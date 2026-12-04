// Data and randomization
const normalize = value => String(value ?? "").trim().normalize("NFC").toLowerCase();
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const distinct = values => [...new Map(values.map(value => [normalize(value), value])).values()];
const terms = values => distinct(Array.isArray(values) ? values.map(v => String(v ?? "").trim()).filter(Boolean) : []);
const wordKey = (id, word) => normalize(id) ? `id:${String(id).trim()}` : `word:${normalize(word)}`;
const words = vocabularyDb.filter(w => normalize(w?.word) && normalize(w?.meaning)).map(w => ({
  ...w, word:String(w.word).trim(), meaning:String(w.meaning).trim(),
  level:Number.isInteger(+w.level) && +w.level > 0 ? +w.level : 1,
  key:wordKey(w.id,w.word),
  synonyms:terms(w.synonyms), antonyms:terms(w.antonyms), spellings:terms(w.spellings),
  examples:terms([w.example,...terms(w.contexts?.correct)]),
  incorrectExamples:terms(w.contexts?.incorrect)
}));
const wordByKey = new Map(words.map(w => [w.key,w]));
const levels = [...new Set([1,2,3,...words.map(w => w.level)])].sort((a,b) => a-b);
const levelName = level => ({1:"Beginner",2:"Intermediate",3:"Advanced"})[level] || `Level ${level}`;
const levelWords = level => words.filter(w => w.level === level);
const letters = w => Array.from(w.word.toUpperCase());
const letterWord = w => /^[a-z]+$/i.test(w.word);
const wordsBySpelling = new Map();
for (const word of words) {
  for (const term of [word.word,...word.spellings, ...word.synonyms, ...word.antonyms]) {
    const key = normalize(term);
    if (!wordsBySpelling.has(key)) wordsBySpelling.set(key,new Set());
    wordsBySpelling.get(key).add(word);
  }
}
const speech = w => {
  const value = normalize(w.partOfSpeech).replace(/\.$/,"");
  return ({adj:"adjective",adv:"adverb",n:"noun",v:"verb"})[value] || value;
};

// Common regional spellings plus per-entry aliases for imported vocabulary.
const regionalPairs = [
  ["color","colour"],["flavor","flavour"],["behavior","behaviour"],["honor","honour"],
  ["neighbor","neighbour"],["labor","labour"],["favorite","favourite"],["humor","humour"],
  ["center","centre"],["theater","theatre"],["meter","metre"],["litre","liter"],
  ["defense","defence"],["offense","offence"],["traveled","travelled"],["traveling","travelling"],
  ["canceled","cancelled"],["organize","organise"],["recognize","recognise"],
  ["analyze","analyse"],["apologize","apologise"],["gray","grey"],["catalog","catalogue"]
];
const regionalSpelling = new Map(regionalPairs.map(([a,b]) => [b,a]));
const canonical = value => regionalSpelling.get(normalize(value)) || normalize(value);

// One insertion, deletion, substitution or adjacent transposition.
function nearSpelling(first, second) {
  let a = canonical(first), b = canonical(second);
  if (a === b) return true;
  if (a.length > b.length) [a,b] = [b,a];
  if (b.length - a.length > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length < b.length) return a.slice(i) === b.slice(i+1);
  return a.slice(i+1) === b.slice(i+1) ||
    (a[i] === b[i+1] && a[i+1] === b[i] && a.slice(i+2) === b.slice(i+2));
}
function typedMatch(value,w) {
  const typed = canonical(value);
  const accepted = [w.word,...w.spellings].map(canonical);
  if (accepted.includes(typed)) return "exact";
  if (!/^[a-z]{6,}$/.test(typed) || knownVocabulary.has(typed)) return "";
  const intended = accepted.some(term => /^[a-z]{7,}$/.test(term) && nearSpelling(typed,term));
  if (intended && ![...knownWords].some(term => !accepted.includes(term) && nearSpelling(typed,term))) return "typo";
  return "";
}
const knownVocabulary = new Set([...wordsBySpelling.keys()].map(canonical));
const knownWords = new Set(words.flatMap(w => [w.word,...w.spellings]).map(canonical));
const shuffle = (values, random = Math.random) => {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
};
const day = (date = new Date()) => {
  const y = date.getFullYear(), m = date.getMonth()+1, d = date.getDate();
  return `${y}-${String(m).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
};
const dayNumber = value => Date.parse(value + "T00:00:00Z") / 86400000;
function seeded(value) {
  let n = Number(value.replaceAll("-",""));
  return () => {
    n = (Math.imul(1664525,n) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}

// Central state and storage
const profileVersion = 2;
const storeKey = "lexiquest-v2";
const legacyStoreKey = "lexiquest-v1";
const defaults = {theme:"system",sound:true,speech:true,hearts:false,unlock:false};
const fresh = () => ({
  version:profileVersion, xp:0, streak:0, last:"", daily:{date:"",keys:[]},
  progress:{}, best:{}, badges:[], favorites:[], settings:{...defaults},
  practice:{}, freezes:{}, modeStats:{}, dailyHistory:{}
});

function migrateLegacy(saved) {
  function convertKey(key) {
    try {
      const [id,,word] = JSON.parse(key);
      return normalize(word) ? wordKey(id,word) : null;
    } catch { return null; }
  }
  const progress = {};
  for (const [key,entry] of Object.entries(saved.progress || {})) {
    const stable = convertKey(key);
    if (stable && entry && (!progress[stable] || entry.box > progress[stable].box)) {
      progress[stable] = entry;
    }
  }
  const settings = {...saved.settings};
  if (typeof settings.light === "boolean") settings.theme = settings.light ? "light" : "dark";
  delete settings.light;
  return {...saved,version:profileVersion,progress,settings,
    daily:{date:saved.daily?.date || "",keys:[...new Set((saved.daily?.keys || []).map(convertKey).filter(Boolean))]}};
}
function load() {
  const initial = fresh();
  try {
    const current = JSON.parse(localStorage.getItem(storeKey));
    const legacy = current ? null : JSON.parse(localStorage.getItem(legacyStoreKey));
    const saved = current || (legacy && migrateLegacy(legacy));
    if (saved?.version !== profileVersion) return initial;
    return prepareImport(saved);
  } catch { return initial; }
}
const state = {screen:"home",level:1,session:null,profile:fresh(),
  bank:{query:"",level:"",status:"",favorites:false,page:0,key:""}
};
const save = () => { try { localStorage.setItem(storeKey,JSON.stringify(state.profile)); } catch {} };
const record = w => state.profile.progress[w.key] || {box:0,due:0,misses:0};
const mastered = list => new Set(list.filter(w => record(w).box >= 3).map(w => w.key)).size;
const ranks = [[0,"Novice"],[350,"Scholar"],[1200,"Wordsmith"],[3000,"Lexicon Master"]];
const rankIndex = xp => ranks.findLastIndex(([threshold]) => xp >= threshold);
const rank = xp => ranks[rankIndex(xp)][1];
const dateAt = number => new Date(number*86400000).toISOString().slice(0,10);
const weekStart = number => number - ((number + 3) % 7 + 7) % 7;
const weekKey = number => dateAt(weekStart(number));
function streakToday() {
  const profile = state.profile;
  const today = dayNumber(day()), gap = today - dayNumber(profile.last);
  if (gap <= 1 || (gap === 2 && !profile.freezes[weekKey(today-1)])) return profile.streak;
  return 0;
}
function markPractice(profile,today) {
  const number = dayNumber(today), gap = number-dayNumber(profile.last);
  if (profile.last !== today) {
    if (gap === 2 && !profile.freezes[weekKey(number-1)]) {
      profile.freezes[weekKey(number-1)] = dateAt(number-1);
    } else if (gap !== 1) {
      profile.streak = 0;
    }
    profile.streak++;
    profile.last = today;
  }
  return profile.practice[today] ||= {actions:0,correct:0,attempts:0};
}
const dueCount = () => words.filter(w => !isNew(w) && record(w).due <= dayNumber(day())).length;
const unlocked = level => {
  if (state.profile.settings.unlock) return true;
  return levels.slice(0,levels.indexOf(level)).every(previous => {
    const pool = levelWords(previous);
    return !pool.length || mastered(pool) / pool.length >= .7;
  });
};
const badges = [
  ["perfect","First Perfect Round"],["week","7-Day Streak"],["century","100 Words Mastered"],
  ["no-hints","No Hints"],["speed-demon","Speed Demon"],["level-complete","Level Complete"]
];
function award(id) {
  if (state.profile.badges.includes(id)) return;
  state.profile.badges.push(id);
  toast(`Trophy unlocked · ${badges.find(([key]) => key === id)[1]}`);
}
const boxIntervals = [0,1,2,4,8,16];
const reviewEvidence = {typed:1,choice:.5,self:.25,memory:0};
function updateWord(w, correct, method, today, aided = false) {
  const before = record(w);
  const evidence = aided ? Math.min(.5,reviewEvidence[method]) : reviewEvidence[method];
  const next = {...before,seen:today};
  if (correct && evidence > 0 && before.due <= today && before.reviewed !== today && before.lapsed !== today) {
    const credit = (before.credit || 0) + evidence;
    const ceiling = method === "self" ? 1 : 5;
    const advance = before.box < ceiling && credit >= 1;
    next.box = advance ? before.box + 1 : before.box;
    next.credit = advance ? 0 : Math.min(credit,.75);
    next.reviewed = today;
    next.due = today + (advance ? boxIntervals[next.box] : 1);
    next.misses = Math.max(0,before.misses - 1);
  } else if (!correct && method !== "memory") {
    next.due = today;
    if (method !== "self") {
      if (before.lapsed !== today) next.box = Math.max(0,before.box - 1);
      next.lapsed = today;
      next.credit = 0;
      next.misses = before.misses + 1;
    }
  }
  state.profile.progress[w.key] = next;
}
function track(w, correct, method, aided) {
  const profile = state.profile;
  const today = day();
  const activity = markPractice(profile,today);
  activity.actions++;
  if (method === "typed" || method === "choice") {
    activity.attempts++;
    activity.correct += Number(correct);
    const summary = profile.modeStats[state.session.mode] ||= {attempts:0,correct:0};
    summary.attempts++;
    summary.correct += Number(correct);
  }
  if (profile.daily.date !== today) profile.daily = {date:today,keys:[]};
  if (correct && ["typed","choice"].includes(method) && !profile.daily.keys.includes(w.key)) profile.daily.keys.push(w.key);
  const available = levels.filter(unlocked);
  const firstRecall = correct && (method === "typed" || method === "choice") && record(w).learned == null;
  updateWord(w,correct,method,dayNumber(today),aided);
  if (firstRecall) profile.progress[w.key].learned = dayNumber(today);
  const pool = levelWords(w.level);
  if (pool.length && mastered(pool) === pool.length) award("level-complete");
  if (profile.streak >= 7) award("week");
  if (mastered(words) >= 100) award("century");
  if (levels.some(level => unlocked(level) && !available.includes(level))) {
    toast("New level unlocked!");
    confetti();
  }
}

// Game catalog and question generation
const modes = {
  learn:["◇","Learn & Test","Study new words, then recall them right away."],
  flash:["◫","Flashcards","Flip, listen and rate your recall."],
  quiz:["✦","Synonym & Antonym Quiz","Choose the closest or opposite meaning."],
  meaning:["≡","Definition Quiz","Choose the meaning of the word."],
  adaptive:["↗","Adaptive Practice","Move from recognition to recall and sentence context."],
  weak:["◎","Weak Words","Drill the words you have missed most."],
  retrieval:["⌨","Word Retrieval","Recall the word from its definition."],
  speed:["ϟ","Speed Round","Build a combo in 60 seconds."],
  memory:["▦","Memory Match","Pair each word with its definition."],
  hangman:["♥","Hangman","Guess the letters before your hearts run out."],
  context:["≋","Context Practice","Find the sentence that uses the word correctly."],
  fill:["＿","Fill in the Blank","Use the sentence to find the missing word."],
  blitz:["↔","True or False Blitz","Tap or swipe to judge a synonym pair."],
  daily:["☀","Daily Challenge","Play today's ten mixed questions."],
  review:["↻","Review Mode","Practice missed words and due reviews."]
};
function nearbyWords(w) {
  const part = speech(w);
  return words.filter(other => other.key !== w.key && speech(other) === part &&
    Math.abs(other.level-w.level) <= 1);
}

function relatedTerms(w) {
  const entries = [...(wordsBySpelling.get(normalize(w.word)) || [])];
  const terms = entries.flatMap(other => normalize(other.word) === normalize(w.word) ?
    [other.word,...other.spellings,...other.synonyms,...other.antonyms] : [other.word]);
  return new Set([w.word,...w.spellings,...w.synonyms,...w.antonyms,...terms].map(canonical));
}
function choice(w, types, random) {
  const valid = relatedTerms(w);
  const synonyms = new Set(w.synonyms.map(canonical));
  const neighbors = nearbyWords(w).filter(other => !valid.has(canonical(other.word)) &&
    !other.synonyms.some(term => synonyms.has(canonical(term))));
  for (const type of shuffle(types.filter(type => w[type].length),random)) {
    const answer = shuffle(w[type],random)[0];
    const label = type === "synonyms" ? "synonym" : "antonym";
    const candidates = [w.level,w.level-1,w.level+1].flatMap(level =>
      shuffle(distinct(neighbors.filter(other => other.level === level)
        .flatMap(other => [...other.synonyms,...other.antonyms])),random));
    const other = [];
    for (const term of candidates) {
      const key = canonical(term);
      if (valid.has(key) || other.some(prior => canonical(prior) === key)) continue;
      if ([...valid,...other].some(prior => Math.min(key.length,prior.length) >= 5 && nearSpelling(key,prior))) continue;
      other.push(term);
      if (other.length === 3) break;
    }
    if (other.length) return {w,answer,options:shuffle([answer,...other],random),
      prompt:`What is a ${label} for ${w.word}?`,note:`${answer} is a ${label} of ${w.word}.`};
  }
  return null;
}
function meaningChoice(w, random) {
  const target = normalize(w.meaning);
  const related = relatedTerms(w);
  const alternatives = shuffle(distinct(nearbyWords(w).filter(other =>
    !related.has(canonical(other.word))).map(other => other.meaning))
    .filter(meaning => !nearSpelling(target,meaning)),random).slice(0,3);
  if (!alternatives.length) return null;
  return {w,answer:w.meaning,options:shuffle([w.meaning,...alternatives],random),
    prompt:`What does “${w.word}” mean?`,note:w.example || w.meaning};
}
function blank(w, random) {
  const pattern = w.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const match = new RegExp(`(?<![\\p{L}\\p{N}])${pattern}(?![\\p{L}\\p{N}])`,"giu");
  const sentence = shuffle(w.examples,random).map(example => example.replace(match,"______"))
    .find(example => example.includes("______"));
  if (!sentence) return null;
  const other = shuffle(distinct(words.map(v => v.word)).filter(v => normalize(v) !== normalize(w.word)),random).slice(0,3);
  return {w,answer:w.word,prompt:sentence,options:other.length ? shuffle([w.word,...other],random) : []};
}
function truth(w, random = Math.random) {
  const yes = shuffle(w.synonyms,random)[0];
  const valid = new Set([w.word,...w.synonyms,...w.spellings].map(canonical));
  const no = shuffle(w.antonyms.filter(v => !valid.has(canonical(v))),random)[0];
  if (!yes || !no) return null;
  const term = !no || random() < .5 ? yes : no;
  const correct = term === yes;
  return {w,answer:correct ? "True" : "False",options:["True","False"],swipe:true,
    prompt:`Is “${term}” a synonym of “${w.word}”?`,note:correct ? `${term} has a similar meaning.` : `A synonym is ${yes}.`};
}
const definition = w => ({w,answer:w.word,prompt:w.meaning,options:[]});
function contextQuestion(w,random) {
  const correct = new Set(w.examples.map(normalize));
  const distractors = shuffle(w.incorrectExamples.filter(sentence => !correct.has(normalize(sentence))),random).slice(0,3);
  if (!correct.size || !distractors.length) return null;
  const answer = shuffle(w.examples,random)[0];
  return {w,answer,options:shuffle([answer,...distractors],random),
    prompt:`Which sentence uses “${w.word}” correctly?`,note:w.meaning};
}
function chooseQuestion(mode,w,random = Math.random) {
  if (mode === "context") return contextQuestion(w,random);
  if (mode === "meaning") return meaningChoice(w,random);
  if (["adaptive","weak","learn"].includes(mode)) return adaptiveQuestion(w,random);
  if (mode === "blitz") return truth(w,random);
  if (mode === "fill") return blank(w,random);
  if (["quiz","speed"].includes(mode)) return choice(w,["synonyms","antonyms"],random) || meaningChoice(w,random);
  return definition(w);
}
function adaptiveQuestion(w,random) {
  const {box,misses} = record(w);
  if (box >= 3 && !misses) {
    const context = blank(w,random);
    if (context) return {...context,options:[]};
  }
  if (box < 2 || misses) return meaningChoice(w,random) || definition(w);
  return definition(w);
}
const isNew = w => !record(w).box && record(w).seen == null;
function dailyQuestions(date) {
  const random = seeded(date);
  const pool = shuffle(words,random);
  if (!pool.length) return [];
  return Array.from({length:10},(_,i) => {
    const w = pool[i % pool.length];
    const mode = ["quiz","retrieval","fill","blitz","meaning"][i % 5];
    return chooseQuestion(mode,w,random) || definition(w);
  });
}
function reviewWords(pool) {
  const today = dayNumber(day());
  return shuffle(pool).sort((a,b) => {
    const first = record(a), second = record(b);
    return (second.misses > 0) - (first.misses > 0) ||
      (second.due <= today && second.seen != null) - (first.due <= today && first.seen != null) ||
      second.misses - first.misses || first.box - second.box;
  });
}
function mixedQuestions(pool, limit, makeQuestion) {
  const today = dayNumber(day());
  const buckets = [[],[],[]];
  for (const w of shuffle(pool)) {
    const progress = record(w);
    if (progress.misses || (progress.seen != null || progress.box) && progress.due <= today) {
      buckets[0].push(w);
    } else if (progress.seen == null && !progress.box) {
      buckets[1].push(w);
    } else {
      buckets[2].push(w);
    }
  }
  buckets[0].sort((a,b) => record(b).misses-record(a).misses || record(a).due-record(b).due);
  buckets[2].sort((a,b) => (record(b).seen || 0)-(record(a).seen || 0));
  const due = Math.round(limit*.5), novel = Math.round(limit*.3);
  const result = [], selected = new Set();
  function take(bucket, count) {
    while (bucket.length && count > 0 && result.length < limit) {
      const w = bucket.shift();
      if (selected.has(w.key)) continue;
      const question = makeQuestion(w);
      if (question) {
        selected.add(w.key);
        result.push(question);
        count--;
      }
    }
  }
  [due,novel,limit-due-novel].forEach((count,i) => take(buckets[i],count));
  for (const bucket of buckets) take(bucket,limit-result.length);
  return shuffle(result);
}
function buildQuestions(mode,pool) {
  const makeQuestion = w => mode === "hangman" && !letterWord(w) ? null : chooseQuestion(mode,w);
  if (mode === "review") return reviewWords(pool).slice(0,12).map(makeQuestion);
  if (mode === "learn") return shuffle(pool.filter(isNew)).slice(0,12).map(makeQuestion);
  if (mode === "weak") return reviewWords(pool.filter(w => record(w).misses > 0)).slice(0,12).map(makeQuestion);
  return mixedQuestions(pool,mode === "memory" ? 6 : 12,makeQuestion);
}
function begin(mode) {
  clearClock();
  const date = day();
  const pool = levelWords(state.level);
  const limit = mode === "daily" ? dailyQuestions(date) : buildQuestions(mode,pool);
  const cards = mode === "memory" ? shuffle(limit.flatMap(({w},i) =>
    [{pair:i,w,label:w.word},{pair:i,w,label:w.meaning}])) : [];
  state.session = {
    mode,level:state.level,date,questions:limit,cards,i:0,score:0,xp:0,streak:0,correct:0,attempts:0,
    lives:3,missed:new Map(),recap:new Map(),started:Date.now(),since:Date.now(),answered:false,
    flipped:false,rated:new Set(),entry:"type",hint:"",hintCount:0,tiles:[],used:[],
    guesses:new Set(),open:[],matches:new Set(),moves:0,memoryLocked:false,hintsUsed:0,rankUp:"",completed:false
  };
  prepareTiles();
  navigate("game");
  if (limit.length && ["speed","memory"].includes(mode)) clock = setInterval(updateClock,200);
}
const current = () => state.session.questions[state.session.i];
const combo = streak => Math.min(5,1+Math.floor(streak/2));
const elapsed = start => Math.floor((Date.now()-start)/1000);
function score(w, correct, method) {
  const s = state.session, oldRank = rank(state.profile.xp);
  s.attempts++;
  s.streak = correct ? s.streak + 1 : 0;
  if (correct) {
    s.correct++;
    const fast = elapsed(s.since) < 5 ? 5 : 0;
    const points = Math.max(1, (10 + fast + (s.hintCount ? 0 : 3)) * combo(s.streak) - 5*s.hintCount);
    const xp = Math.max(1, Math.round(points/2));
    s.score += points;
    s.xp += xp;
    state.profile.xp += xp;
  } else {
    s.missed.set(w.key,w.word);
    if (lifeMode()) s.lives--;
  }
  track(w,correct,method,s.hintCount > 0 || s.taught);
  if (rank(state.profile.xp) !== oldRank) {
    s.rankUp = rank(state.profile.xp);
    toast(`Rank up · ${s.rankUp}`);
    confetti();
  }
  sound(correct);
  save();
}
const lifeMode = () => state.profile.settings.hearts && ["quiz","fill","blitz","daily"].includes(state.session.mode);
function accept(answer, method = "choice") {
  const s = state.session, q = current();
  if (!q || s.intro || s.answered || !normalize(answer)) return;
  if (s.mode === "speed" && elapsed(s.started) >= 60) return finish();
  s.answered = true;
  s.selected = normalize(answer);
  const matching = method === "typed" ? typedMatch(answer,q.w) : "";
  s.result = s.selected === normalize(q.answer) || Boolean(matching);
  s.typo = matching === "typo";
  if (!s.result) s.recap.set(q.w.key,{w:q.w,given:String(answer),answer:q.answer,note:q.note});
  score(q.w,s.result,s.typo ? "choice" : method);
  render();
  focusControl("[data-action=next]");
  if (["speed","blitz"].includes(s.mode)) schedule(s,s.result ? 380 : 800,() => {
    if (current() === q) next();
  });
}
function prepareTiles() {
  const s = state.session, w = current()?.w;
  s.intro = Boolean(w && isNew(w) && ["learn","quiz","meaning","retrieval","fill","context","adaptive","review","hangman","blitz"].includes(s.mode));
  s.taught = s.intro;
  s.tiles = w && letterWord(w) ? shuffle(letters(w)) : [];
  if (s.tiles.length > 1 && s.tiles.join("") === w.word.toUpperCase()) s.tiles.reverse();
  s.used = [];
}
function startQuestion() {
  const s = state.session;
  if (!s.intro) return;
  const {w} = current();
  state.profile.progress[w.key] = {...record(w),seen:dayNumber(day())};
  s.intro = false;
  s.since = Date.now();
  save();
  render();
  focusControl(".prompt");
}
function next() {
  const s = state.session;
  if (!s.answered) return;
  if ((lifeMode() && s.lives <= 0) || (s.mode === "speed" && elapsed(s.started) >= 60)) return finish();
  if (++s.i >= s.questions.length) {
    if (s.mode !== "speed") return finish();
    const last = s.questions.at(-1).w;
    const more = buildQuestions("speed",levelWords(state.level));
    if (more.length > 1 && more[0].w === last) more.push(more.shift());
    s.questions = more;
    s.i = 0;
  }
  Object.assign(s,{answered:false,selected:"",hint:"",hintCount:0,since:Date.now(),guesses:new Set()});
  prepareTiles();
  render();
  focusControl(".word-input, .prompt");
}
function flashMove(delta) {
  const s = state.session;
  if (s.i + delta < 0) return;
  if (s.i + delta >= s.questions.length) return finish();
  s.i += delta;
  s.flipped = false;
  s.since = Date.now();
  render();
  focusControl(".flip");
}
function rate(correct) {
  const s = state.session, {w} = current();
  if (!s.flipped || s.rated.has(w.key)) return;
  s.rated.add(w.key);
  score(w,correct,"self");
  flashMove(1);
}
function memoryCounter(s) {
  return `${s.matches.size} / ${s.questions.length} pairs · ${s.moves} moves`;
}
function updateMemoryBoard() {
  const s = state.session;
  const controls = document.querySelectorAll(".board button");
  controls.forEach((control,i) => {
    const card = s.cards[i], match = s.matches.has(card.pair);
    const revealed = match || s.open.includes(i);
    control.textContent = revealed ? card.label : "◇";
    control.className = match ? "good" : revealed ? "" : "hidden-card";
    control.disabled = revealed || s.memoryLocked;
    control.setAttribute("aria-label",revealed ? card.label : `Hidden card ${i+1}`);
  });
  document.querySelector("#round-count").textContent = memoryCounter(s);
  document.querySelector(".game .score").textContent = s.score;
  document.querySelector("#round-streak").textContent = `x${combo(s.streak)} · ${s.streak} streak`;
  const progress = document.querySelector(".game .bar");
  progress.setAttribute("aria-valuenow",s.matches.size);
  progress.firstElementChild.style.width = `${100*s.matches.size/s.questions.length}%`;
  saveRound();
}
function memoryPick(index) {
  const s = state.session, card = s.cards[index];
  if (!card || s.memoryLocked || s.open.includes(index) || s.matches.has(card.pair)) return;
  s.open.push(index);
  if (s.open.length < 2) {
    updateMemoryBoard();
    focusControl(".board button:not(:disabled)");
    return;
  }
  s.moves++;
  const first = s.cards[s.open[0]];
  if (first.pair === card.pair) {
    s.matches.add(card.pair);
    s.open = [];
    score(card.w,true,"memory");
    s.since = Date.now();
    if (s.matches.size === s.cards.length / 2) return finish();
    updateMemoryBoard();
    focusControl(".board button:not(:disabled)");
  } else {
    sound(false);
    s.memoryLocked = true;
    updateMemoryBoard();
    const revealed = s.open;
    schedule(s,800,() => {
      if (s.open !== revealed) return;
      const retryIndex = s.open[0];
      s.open = [];
      s.memoryLocked = false;
      updateMemoryBoard();
      focusControl(`[data-action=memory][data-value="${retryIndex}"]`);
    });
  }
}
function guess(letter) {
  const s = state.session, answer = current().w.word.toUpperCase();
  if (s.answered || !/^[A-Z]$/.test(letter) || s.guesses.has(letter)) return;
  s.guesses.add(letter);
  const won = [...answer].every(char => s.guesses.has(char));
  const lost = mistakes() >= 6;
  if (won || lost) return accept(won ? answer : "—");
  if (!answer.includes(letter)) sound(false);
  render();
  focusControl(".tiles button:not(:disabled)");
}
const mistakes = () => [...state.session.guesses].filter(char => !current().w.word.toUpperCase().includes(char)).length;
function hint(kind) {
  const s = state.session, w = current().w;
  if (s.answered) return;
  const message = kind === "letter" ? `Starts with ${Array.from(w.word)[0]}.` : String(w.partOfSpeech || "");
  if (!message || s.hint.includes(message)) return;
  s.hint = [s.hint,message].filter(Boolean).join(" · ");
  s.hintCount++;
  s.hintsUsed++;
  const typed = document.querySelector(".word-input")?.value;
  render();
  const input = document.querySelector(".word-input");
  if (input) { input.value = typed || ""; input.focus(); }
}
const accuracy = s => s.attempts ? Math.round(100*s.correct/s.attempts) : 0;
function finish() {
  if (state.screen !== "game") return;
  const s = state.session, best = state.profile.best;
  best[s.mode] = Math.max(best[s.mode] || 0,s.score);
  if (s.attempts && s.correct === s.attempts &&
      (s.mode !== "flash" || s.rated.size === s.questions.length)) {
    award("perfect");
    confetti();
  }
  if (s.attempts >= 3 && s.correct === s.attempts && !s.hintsUsed &&
      !["flash","memory"].includes(s.mode)) award("no-hints");
  if (s.mode === "speed" && s.correct >= 15) award("speed-demon");
  if (s.mode === "daily" && s.attempts) {
    const history = state.profile.dailyHistory;
    const previous = history[s.date];
    const bestRound = !previous || s.score > previous.score;
    history[s.date] = {
      runs:(previous?.runs || 0)+1,score:bestRound ? s.score : previous.score,
      correct:bestRound ? s.correct : previous.correct,attempts:bestRound ? s.attempts : previous.attempts
    };
  }
  s.completed = true;
  saveRound();
  save();
  navigate("results");
  if (s.rankUp) {
    document.querySelector("#earned-rank").textContent = s.rankUp;
    document.querySelector("#rank-dialog").showModal();
  }
}

// Rendering
const app = document.querySelector("#app");
const settings = document.querySelector("#settings");
const resetDialog = document.querySelector("#confirm");
const button = (text, action, value = "", attributes = "") =>
  `<button type="button" data-action="${action}" data-value="${escapeHtml(value)}" ${attributes}>${text}</button>`;
const bar = (part,total,label) =>
  `<span class="bar" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${total || 1}" aria-valuenow="${part}"><i style="width:${total ? 100*part/total : 0}%"></i></span>`;
const focusControl = selector => document.querySelector(selector)?.focus({preventScroll:true});
function navigate(screen) {
  if (screen !== "game") {
    clearClock();
    const s = state.session;
    if (state.screen === "game" && s && !s.completed) {
      s.pausedAt = Date.now();
      if (s.memoryLocked) {
        s.open = [];
        s.memoryLocked = false;
      }
      saveRound();
    }
  }
  state.screen = screen;
  render(true);
  app.focus({preventScroll:true});
  window.scrollTo(0,0);
  if (screen === "results") animateTotal();
}
const systemTheme = matchMedia("(prefers-color-scheme: dark)");
function applyTheme() {
  const {theme} = state.profile.settings;
  document.documentElement.dataset.theme = theme === "system" ? (systemTheme.matches ? "dark" : "light") : theme;
  const control = document.querySelector("[data-action=theme]");
  control.textContent = document.documentElement.dataset.theme === "dark" ? "☀" : "☾";
}
systemTheme.addEventListener("change",applyTheme);
function render(enter = false) {
  applyTheme();
  const markup = {home:homeView,stats:statsView,game:gameView,results:resultsView,bank:bankView,word:wordView}[state.screen]();
  const oldFocus = enter ? null : document.activeElement;
  const scroll = window.scrollY;
  app.innerHTML = `<div${enter ? ' class="enter"' : ''}>${markup}</div>`;
  if (oldFocus?.dataset.action && !oldFocus.isConnected) {
    const {action,value = ""} = oldFocus.dataset;
    focusControl(`[data-action="${CSS.escape(action)}"][data-value="${CSS.escape(value)}"]:not(:disabled)`);
  }
  if (!enter && window.scrollY !== scroll) window.scrollTo(0,scroll);
  if (app.querySelector("#clock")) updateClock();
  if (state.screen === "game") saveRound();
}
const modeGroups = [
  ["Learn",["learn","flash","meaning"]],
  ["Practice",["adaptive","quiz","retrieval","fill","context","memory","hangman","review","weak"]],
  ["Challenge",["speed","blitz","daily"]]
];
function homeView() {
  const {profile,session} = state;
  if (!unlocked(state.level)) state.level = levels.find(unlocked) || 1;
  const goal = profile.daily.date === day() ? profile.daily.keys.length : 0;
  const today = dayNumber(day());
  const days = Object.keys(profile.practice).filter(date => dayNumber(date) >= weekStart(today) && dayNumber(date) <= today).length;
  const index = rankIndex(profile.xp);
  const lower = ranks[index][0], upcoming = ranks[index+1];
  const featured = words.length ? shuffle(words,seeded(day()))[0] : null;
  const canResume = session && !session.completed && session.mode !== "speed" && session.questions.length;
  return `<section class="hero"><div>
    <p class="eyebrow">${rank(profile.xp)}</p>
    <h1>Welcome to LexiQuest</h1>
    <p>Learn new words and put your recall to the test.</p>
    <div class="metrics"><span class="gold">⚡ ${profile.xp} XP</span>
      <span><span class="flame" aria-hidden="true">🔥</span> ${streakToday()} day streak</span>
      <span>◆ ${mastered(words)} mastered</span></div>
    ${upcoming ? `<div class="rank-progress">${bar(profile.xp-lower,upcoming[0]-lower,"Rank progress")}
      <small>${upcoming[0]-profile.xp} XP to ${upcoming[1]}</small></div>` : "<p>Highest rank reached</p>"}
    ${canResume ? button("Continue where you left off","resume","",'class="primary resume"') : ""}
    </div><div class="ring" style="--goal:${Math.min(goal*10,100)}" aria-label="Daily goal: ${goal} of 10 words"><div><strong>${Math.min(goal,10)}/10</strong><small>Daily goal</small></div></div>
    </section>
    <div class="grid group">
      <section class="panel dashboard-card"><h2>Review today</h2><p>${dueCount()} words due</p>
        <small>${days}/5 practice days this week · ${profile.freezes[weekKey(today)] ? "Streak freeze used" : "1 weekly freeze available"}</small></section>
      ${featured ? `<section class="panel dashboard-card"><p class="eyebrow">Word of the Day</p><h2>${escapeHtml(featured.word)}</h2>
        <p>${escapeHtml(featured.meaning)}</p>${button("View word","word-detail",featured.key)}</section>` : ""}
    </div>
    <section class="group"><h2>Choose your level</h2><div class="grid">${levels.map(level => {
      const pool = levelWords(level), count = mastered(pool), open = unlocked(level);
      const percent = pool.length ? Math.round(100*count/pool.length) : 0;
      return button(`<span class="line"><strong>${levelName(level)}</strong><span class="mini-ring" style="--goal:${percent}"><span>${percent}%</span></span></span>
        <small>${!open ? "Locked · 70% mastery required" : state.level === level ? "Selected" : "Unlocked"}</small>
        <span class="level-count">${count} / ${pool.length} mastered</span>`,"level",level,
        `class="level" aria-pressed="${state.level === level}" ${open ? "" : "disabled"}`);
    }).join("")}</div></section>
    <section class="group"><div class="line"><h2>Choose a game</h2><p class="muted">${levelName(state.level)} · ${levelWords(state.level).length} words</p></div>
    ${modeGroups.map(([group,ids]) => `<section class="mode-group" data-group="${group.toLowerCase()}"><h3>${group}</h3>
      <div class="grid">${ids.map(id => {
      const [icon,title,description] = modes[id];
      return button(`<span class="icon" aria-hidden="true">${icon}</span><strong>${title}</strong><small>${description}</small>`,"begin",id,'class="mode"');
    }).join("")}</div></section>`).join("")}</section>`;
}
function gameView() {
  const s = state.session;
  const label = modes[s.mode][1];
  if (!s.questions.length) {
    const message = s.mode === "weak" ? "No weak words yet. Missed quiz answers will appear here." :
      s.mode === "learn" ? "You have seen every word in this level. Try Adaptive Practice or Review." :
      "No playable words for this game yet. Try another mode or add vocabulary with the needed word fields.";
    return `<section class="game">${button("← Back","home")}<div class="panel"><h1>${label}</h1><p>${message}</p></div></section>`;
  }
  const counter = s.mode === "memory" ? memoryCounter(s) :
    s.mode === "speed" ? `${s.attempts} answered` : `${s.i+1} / ${s.questions.length}`;
  const part = s.mode === "memory" ? s.matches.size : s.i + Number(s.mode === "flash" || s.answered);
  const content = s.mode === "flash" ? flashView() : s.mode === "memory" ? memoryView() :
    s.intro ? `<p class="eyebrow">New word</p>${wordContent(current().w)}
      ${button("Test me","start-question","",'class="primary"')}` : questionView();
  return `<section class="game"><div class="line">${button("← Back","home")}<div class="metrics">
    <span id="round-count">${counter}</span><span class="gold"><b class="score">${s.score}</b> pts</span>
    <span id="round-streak">x${combo(s.streak)} · ${s.streak} streak</span>
    ${lifeMode() ? `<span aria-label="${s.lives} lives">${"♥".repeat(s.lives)}${"♡".repeat(3-s.lives)}</span>` : ""}
    ${["memory","speed"].includes(s.mode) ? '<span id="clock"></span>' : ""}</div></div>
    <h1>${label}</h1>${s.mode === "speed" ? "" : bar(part,s.questions.length,"Round progress")}
    <div class="panel">${content}</div></section>`;
}
function flashView() {
  const s = state.session, {w} = current();
  return `<div class="line"><p class="muted">Tap the card or press Space</p>
    ${button("♪","speak","","aria-label='Pronounce word' title='Pronounce word'")}
    ${button("Shuffle","shuffle")}</div>
    ${button(`<span class="flip-stack">
      <span class="face" aria-hidden="${s.flipped}"><strong>${escapeHtml(w.word)}</strong><small>${escapeHtml(w.partOfSpeech)}</small></span>
      <span class="face back" aria-hidden="${!s.flipped}"><strong>${escapeHtml(w.meaning)}</strong>
      ${w.example ? `<em>${escapeHtml(w.example)}</em>` : ""}
      <small>Synonym · ${escapeHtml(w.synonyms[0] || "—")}　 Antonym · ${escapeHtml(w.antonyms[0] || "—")}</small></span></span>`,
      "flip","","class='flip' aria-pressed='" + s.flipped + "'")}
    <div class="line group"><div class="actions">
      ${button("← Previous","previous","",s.i ? "" : "disabled")}
      ${button(s.i+1 === s.questions.length ? "Finish" : "Next →","flash-next")}</div><div class="actions">
      ${button("Still learning","rate","no",s.flipped && !s.rated.has(w.key) ? "" : "disabled")}
      ${button("I knew it","rate","yes",s.flipped && !s.rated.has(w.key) ? 'class="primary"' : "disabled")}</div></div>`;
}
function memoryView() {
  const s = state.session;
  return `<p class="muted">Match each word to its definition.</p><div class="board">${s.cards.map((card,i) => {
    const match = s.matches.has(card.pair), open = s.open.includes(i);
    return button(match || open ? escapeHtml(card.label) : "◇","memory",i,
      `class="${match ? "good" : open ? "" : "hidden-card"}" ${match || open || s.memoryLocked ? "disabled" : ""}
      aria-label="${match || open ? escapeHtml(card.label) : "Hidden card " + (i+1)}"`);
  }).join("")}</div>`;
}
function questionView() {
  const s = state.session, q = current();
  const fill = s.mode === "fill" && q.options.length;
  const toggle = fill && !s.answered ? `<div class="actions">
    ${button("Pick","fill-entry","pick",`aria-pressed="${s.fillEntry !== "type"}"`)}
    ${button("Type","fill-entry","type",`aria-pressed="${s.fillEntry === "type"}"`)}
    </div>` : "";
  const input = s.mode === "hangman" ? hangView() :
    fill && s.fillEntry === "type" && !s.answered ? answerForm :
    q.options.length ? optionsView(q) : entryView();
  return `<div ${q.swipe ? 'class="swipe" data-swipe' : ""}>
    <p class="eyebrow">${q.swipe ? "True or false · Swipe right or left" :
      s.mode === "fill" ? "Complete the sentence" : q.options.length ? "Choose an answer" : "Recall the word"}</p>
    <h2 class="prompt" tabindex="-1">${escapeHtml(q.prompt)}</h2>${toggle}${input}
    ${s.answered ? `<div class="feedback ${s.result ? "good" : "bad"}" role="status">
      <strong>${s.typo ? "Close spelling · " + escapeHtml(q.answer) : s.result ? "Correct!" : "Answer · " + escapeHtml(q.answer)}</strong> ${escapeHtml(q.note || q.w.meaning)}
      </div>${button("Continue →","next","",'class="primary"')}` : ""}</div>`;
}
function optionsView(q) {
  const s = state.session;
  return `<div class="options">${q.options.map((option,i) => {
    const key = normalize(option);
    const tone = !s.answered ? "" : key === normalize(q.answer) ? "good" : key === s.selected ? "bad" : "";
    return button(`<span class="key" aria-hidden="true">${i+1}</span>${escapeHtml(option)}`,"option",i,
      `class="${tone}" ${s.answered ? "disabled" : ""}`);
  }).join("")}</div>`;
}
const answerForm = '<form id="answer-form"><label for="word-input">Your answer</label><input class="word-input" id="word-input" name="word" required autocomplete="off" autocapitalize="none" spellcheck="false"><button class="primary">Check answer</button></form>';
function entryView() {
  const s = state.session, w = current().w;
  if (s.answered) return "";
  const tiles = s.entry === "tiles" && s.tiles.length;
  return `<div class="actions">
    ${button("Type","entry","type",`aria-pressed="${!tiles}"`)}
    ${button("Scrambled letters","entry","tiles",`aria-pressed="${Boolean(tiles)}" ${s.tiles.length ? "" : "disabled"}`)}</div>
    ${tiles ? `<p class="assembled" aria-label="Built word">${s.used.map(i => escapeHtml(s.tiles[i])).join("") || "…"}</p>
    <div class="tiles">${s.tiles.map((letter,i) => button(escapeHtml(letter),"tile",i,s.used.includes(i) ? "disabled" : "")).join("")}</div>
    <div class="actions">${button("Undo","undo")}${button("Clear","clear")}${button("Check","check-tiles","",'class="primary"')}</div>` :
    answerForm}
    <div class="actions group">${button("First letter (−5)","hint","letter")}
    ${w.partOfSpeech ? button("Part of speech (−5)","hint","speech") : ""}</div>
    ${s.hint ? `<p class="muted" role="status">${escapeHtml(s.hint)}</p>` : ""}`;
}
function hangView() {
  const s = state.session, hearts = 6-mistakes();
  const figure = ['<circle cx="132" cy="48" r="12"/>','<path d="M132 60v45"/>',
    '<path d="M132 72l-23 20"/>','<path d="M132 72l23 20"/>','<path d="M132 105l-20 30"/>','<path d="M132 105l20 30"/>'];
  return `<svg class="hang-drawing" viewBox="0 0 176 160" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round">
    <path class="gallows" d="M16 148h82 M48 148V16h84v19 M48 43l24-27"/>
    ${figure.slice(0,6-hearts).map((part,i) => `<g class="${i === 5-hearts && !s.answered ? "draw-part" : ""}">${part}</g>`).join("")}</svg>
    <p class="gold" aria-label="${hearts} hearts left">${"♥".repeat(hearts)}${"♡".repeat(6-hearts)}</p>
    <p class="assembled">${letters(current().w).map(char => s.guesses.has(char) ? char : "_").join(" ")}</p>
    <div class="tiles">${Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ",char =>
      button(char,"guess",char,s.answered || s.guesses.has(char) ? "disabled" : "")).join("")}</div>`;
}
// Word Bank uses a stable search input and updates only the results while typing.
const wordStatus = w => record(w).box >= 3 ? "Mastered" : isNew(w) ? "New" : "Learning";
const favorite = w => state.profile.favorites.includes(w.key);
function wordContent(w) {
  return `<div class="line"><h2>${escapeHtml(w.word)}</h2>
    ${button("♪","speak-word",w.key,'aria-label="Pronounce word" title="Pronounce word"')}</div>
    ${w.partOfSpeech ? `<p class="muted">${escapeHtml(w.partOfSpeech)}</p>` : ""}
    <p>${escapeHtml(w.meaning)}</p>
    ${w.examples.length ? `<ul class="examples">${w.examples.slice(0,3).map(example =>
      `<li><em>${escapeHtml(example)}</em></li>`).join("")}</ul>` : ""}
    ${w.synonyms.length ? `<p>Synonyms · ${w.synonyms.map(escapeHtml).join(", ")}</p>` : ""}
    ${w.antonyms.length ? `<p>Antonyms · ${w.antonyms.map(escapeHtml).join(", ")}</p>` : ""}`;
}
function wordList() {
  const filter = state.bank, query = normalize(filter.query);
  const matches = words.filter(w => (!filter.level || w.level === Number(filter.level)) &&
    (!filter.status || wordStatus(w) === filter.status) && (!filter.favorites || favorite(w)) &&
    (!query || [w.word,w.meaning,...w.synonyms,...w.antonyms].some(term => normalize(term).includes(query))));
  const size = 24;
  const pages = Math.max(1,Math.ceil(matches.length/size));
  filter.page = Math.min(filter.page,pages-1);
  const visible = matches.slice(filter.page*size,(filter.page+1)*size);
  return `<p class="muted" role="status">${matches.length} matching words</p>
    ${visible.length ? `<ul class="word-list">${visible.map(w => `<li>
      ${button(escapeHtml(w.word),"word-detail",w.key,'class="word-link"')}
      <small>${levelName(w.level)} · ${wordStatus(w)}</small>${favoriteButton(w)}</li>`).join("")}</ul>` :
      "<p>Try a different search or filter.</p>"}
    ${pages > 1 ? `<div class="line">${button("Previous","bank-page",-1,filter.page ? "" : "disabled")}
      <span>Page ${filter.page+1} of ${pages}</span>${button("Next","bank-page",1,filter.page+1 < pages ? "" : "disabled")}</div>` : ""}`;
}
function favoriteButton(w) {
  return button(favorite(w) ? "★" : "☆","favorite",w.key,
    `class="gold" aria-label="Favorite ${escapeHtml(w.word)}" aria-pressed="${favorite(w)}"`);
}
function bankView() {
  const bank = state.bank;
  return `<section class="panel"><h1>Word Bank</h1>
    <label for="bank-query">Search words and definitions</label>
    <input id="bank-query" class="word-input" type="search" value="${escapeHtml(bank.query)}" autocomplete="off">
    <div class="actions bank-filters">
      <label>Level <select data-bank="level"><option value="">All</option>${levels.map(level =>
        `<option value="${level}" ${Number(bank.level) === level ? "selected" : ""}>${levelName(level)}</option>`).join("")}</select></label>
      <label>Status <select data-bank="status"><option value="">All</option>${["New","Learning","Mastered"].map(status =>
        `<option ${bank.status === status ? "selected" : ""}>${status}</option>`).join("")}</select></label>
      <label class="setting">Favorites <input data-bank="favorites" type="checkbox" ${bank.favorites ? "checked" : ""}></label>
    </div><div id="bank-results">${wordList()}</div></section>`;
}
function wordView() {
  const w = wordByKey.get(state.bank.key);
  return `${button("← Word Bank","bank")}<section class="panel">
    <div class="line"><p>${levelName(w.level)} · ${wordStatus(w)}</p>${favoriteButton(w)}</div>
    ${wordContent(w)}</section>`;
}
function updateWordList() {
  const results = document.querySelector("#bank-results");
  if (results) results.innerHTML = wordList();
}
function learningInsights(profile) {
  const now = dayNumber(day());
  const active = Array.from({length:35},(_,i) => dateAt(now-34+i));
  const frozen = new Set(Object.values(profile.freezes));
  const daily = Object.entries(profile.dailyHistory).sort(([a],[b]) => b.localeCompare(a));
  const best = Math.max(0,...daily.map(([,entry]) => entry.score));
  const periods = Array.from({length:5},(_,i) => weekStart(now)-(4-i)*7);
  const accuracyFor = ({correct,attempts}) => attempts ? `${Math.round(100*correct/attempts)}%` : "—";
  const trends = periods.map(start => {
    const entries = Array.from({length:7},(_,i) => profile.practice[dateAt(start+i)]).filter(Boolean);
    const correct = entries.reduce((sum,entry) => sum+entry.correct,0);
    const attempts = entries.reduce((sum,entry) => sum+entry.attempts,0);
    const learned = Object.values(profile.progress).filter(entry => entry.learned >= start && entry.learned < start+7).length;
    return `<tr><th scope="row">${dateAt(start)}</th><td>${accuracyFor({correct,attempts})}</td><td>${learned}</td></tr>`;
  });
  return `<section class="panel"><h2>Practice calendar</h2>
    <p class="muted">Last 35 days · Brighter green shows more practice. Violet outlines mark a streak freeze.</p>
    <div class="heatmap">${active.map(date => {
      const count = profile.practice[date]?.actions || 0;
      const text = frozen.has(date) ? `${date}: streak freeze` : `${date}: ${count} practice actions`;
      return `<span role="img" title="${text}" aria-label="${text}" data-heat="${Math.min(3,Math.ceil(count/5))}"
        class="${frozen.has(date) ? "frozen" : ""}"></span>`;
    }).join("")}</div></section>
    <section class="panel"><h2>Weekly learning</h2>
      <table><thead><tr><th scope="col">Week of</th><th scope="col">Accuracy</th><th scope="col">Newly recalled</th></tr></thead>
        <tbody>${trends.join("")}</tbody></table></section>
    <section class="panel"><h2>Accuracy by mode</h2>
      ${Object.entries(profile.modeStats).filter(([mode,entry]) => Object.hasOwn(modes,mode) && entry.attempts)
        .map(([mode,entry]) => `<p>${modes[mode][1]} · ${accuracyFor(entry)} (${entry.correct}/${entry.attempts})</p>`).join("") ||
        "<p>Complete a quiz question to start tracking accuracy.</p>"}</section>
    <section class="panel"><h2>Daily Challenge history</h2>
      ${daily.length ? `<p>Personal best · ${best} points</p><table><thead><tr><th scope="col">Date</th><th scope="col">Best score</th><th scope="col">Attempts</th></tr></thead><tbody>
        ${daily.slice(0,30).map(([date,entry]) => `<tr><th scope="row">${escapeHtml(date)}</th><td>${entry.score}</td><td>${entry.runs}</td></tr>`).join("")}</tbody></table>` :
      "<p>Play the Daily Challenge to start your history.</p>"}</section>`;
}
function statsView() {
  const p = state.profile;
  return `${button("← Back","home")}<section class="panel"><h1>Your progress</h1>
    <p>${rank(p.xp)} · ${p.xp} XP · ${streakToday()} day streak · ${mastered(words)} words mastered</p>
    <h2>Leitner boxes</h2><div class="buckets">${[0,1,2,3,4,5].map(box =>
      `<div class="badge"><strong>${box ? "Box " + box : "New"}</strong><br>${words.filter(w => record(w).box === box).length} words</div>`).join("")}</div></section>
    <section class="panel"><h2>Trophy shelf</h2><div class="grid">${badges.map(([id,title]) => {
      const won = p.badges.includes(id);
      return `<div class="badge ${won ? "" : "locked"}"><strong>${won ? "🏆" : "◇"} ${title}</strong><br><small>${won ? "Unlocked" : "Locked"}</small></div>`;
    }).join("")}</div></section><section class="panel"><h2>Best scores</h2>
    ${Object.entries(p.best).filter(([mode]) => modes[mode]).map(([mode,value]) =>
      `<p>${modes[mode][1]} · ${value} pts</p>`).join("") || "<p>Play a round to record a score.</p>"}</section>${learningInsights(p)}`;
}
function resultsView() {
  const s = state.session, percent = accuracy(s);
  const stars = !s.attempts ? 0 : percent >= 90 ? 3 : percent >= 65 ? 2 : 1;
  const following = levels.slice(levels.indexOf(s.level)+1).find(level => unlocked(level) && levelWords(level).length);
  return `<section class="game panel"><p class="eyebrow">${modes[s.mode][1]}</p><h1>Round complete</h1>
    <p class="stars" aria-label="${stars} out of 3 stars">${"★".repeat(stars)}${"☆".repeat(3-stars)}</p>
    <div class="metrics"><span><b class="score" data-total="${s.score}">${s.score}</b> points</span>
      <span>${percent}% accuracy</span><span>+${s.xp} XP</span></div>
    <div class="group"><h2>Words to review</h2><p>${[...s.missed.values()].map(escapeHtml).join(" · ") || "No missed words this round."}</p>
    ${s.recap.size ? `<ul class="recap">${[...s.recap.values()].map(({w,given,answer,note}) =>
      `<li><strong>${escapeHtml(w.word)}</strong><br>
       <span class="muted">Your answer</span> ${escapeHtml(given)}<br>
       <span class="muted">Expected</span> ${escapeHtml(answer)}<br>${escapeHtml(note || w.meaning)}</li>`).join("")}</ul>` : ""}</div>
    <div class="actions">${button("Retry","retry","",'class="primary"')}${button("Next level","next-level",following ?? "",following ? "" : "disabled")}${button("Home","home")}
    ${s.mode === "daily" ? button("Share result","share") : ""}</div></section>`;
}

// Effects, timing and browser APIs
let clock, toastTimer, audio, confettiTimer;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function toast(message) {
  const region = document.querySelector("#toast");
  region.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { region.textContent = ""; },3800);
}
function confetti() {
  if (reduced.matches) return;
  const effects = document.querySelector("#effects");
  effects.innerHTML = shuffle(Array.from({length:36},(_,i) => i)).map((i,j) =>
    `<i style="--x:${(i-18)*19}px;--y:${(j%9-4)*65+125}px;--color:var(--${["primary","good","gold","bad"][i%4]})"></i>`).join("");
  clearTimeout(confettiTimer);
  confettiTimer = setTimeout(() => { effects.replaceChildren(); },1100);
}
function sound(correct) {
  if (!state.profile.settings.sound) return;
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    audio.resume().catch(() => {});
    const oscillator = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
    oscillator.frequency.setValueAtTime(correct ? 523 : 220,now);
    oscillator.frequency.exponentialRampToValueAtTime(correct ? 784 : 155,now+.14);
    gain.gain.setValueAtTime(.065,now);
    gain.gain.exponentialRampToValueAtTime(.001,now+.17);
    oscillator.connect(gain).connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now+.18);
  } catch {}
}
function pronounce(w) {
  if (!state.profile.settings.speech) return toast("Pronunciation is off in Settings.");
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return toast("Pronunciation is unavailable in this browser.");
  const utterance = new SpeechSynthesisUtterance(w.word);
  utterance.lang = "en";
  utterance.onerror = event => {
    if (!["canceled","interrupted"].includes(event.error)) toast("No pronunciation voice is available.");
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}
const clearClock = () => clearInterval(clock);
function updateClock() {
  const s = state.session, seconds = elapsed(s.started), node = document.querySelector("#clock");
  if (s.mode === "speed" && seconds >= 60) return finish();
  if (node) node.textContent = s.mode === "speed" ? `⏱ ${60-seconds}s left` : `⏱ ${seconds}s`;
}
function schedule(session, delay, callback) {
  setTimeout(() => {
    if (state.screen === "game" && state.session === session) callback();
  },delay);
}
function animateTotal() {
  const total = document.querySelector("[data-total]");
  if (!total || reduced.matches) return;
  const target = Number(total.dataset.total), start = performance.now();
  function frame(now) {
    if (!total.isConnected) return;
    const fraction = Math.min(1,(now-start)/450);
    total.textContent = Math.round(target*fraction);
    if (fraction < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
async function share() {
  const s = state.session;
  const message = `LexiQuest Daily Challenge · ${s.date}\n${s.score} points · ${s.correct}/10 correct · ${accuracy(s)}% accuracy`;
  try {
    await navigator.clipboard.writeText(message);
    toast("Result copied.");
  } catch {
    const field = document.createElement("textarea");
    field.value = message;
    field.setAttribute("aria-label","Shareable daily result");
    document.querySelector(".game").append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch {}
    if (copied) {
      field.remove();
      toast("Result copied.");
    } else {
      toast("Result selected. Copy it to share.");
    }
  }
}

// Event delegation and keyboard shortcuts
const roundKey = "lexiquest-round-v1";
function saveRound() {
  const s = state.session;
  try {
    if (!s || s.completed || s.mode === "speed" || !s.questions.length) return localStorage.removeItem(roundKey);
    const {rated,guesses,matches,missed,recap,...round} = s;
    const snapshot = {...round,savedAt:Date.now(),rated:[...rated],guesses:[...guesses],
      matches:[...matches],missed:[...missed],recap:[...recap]};
    localStorage.setItem(roundKey,JSON.stringify(snapshot,(key,value) => key === "w" ? value.key : value));
  } catch {}
}
function restoreRound() {
  try {
    const raw = JSON.parse(localStorage.getItem(roundKey));
    if (!raw || !Object.hasOwn(modes,raw.mode) || !levels.includes(raw.level) ||
        raw.completed || raw.questions.length <= raw.i || raw.i < 0) return null;
    const revive = row => ({...row,w:wordByKey.get(row.w)});
    const questions = raw.questions.map(revive), cards = raw.cards.map(revive);
    if ([...questions,...cards].some(row => !row.w)) return null;
    return {...raw,questions,cards,rated:new Set(raw.rated),guesses:new Set(raw.guesses),
      matches:new Set(raw.matches),missed:new Map(raw.missed),
      recap:new Map(raw.recap.map(([key,row]) => [key,{...row,w:wordByKey.get(key)}]).filter(([,row]) => row.w)),
      pausedAt:raw.pausedAt || raw.savedAt,
      open:raw.memoryLocked ? [] : raw.open,memoryLocked:false};
  } catch { return null; }
}

// Progress transfers use a validated profile. Import replaces it after confirmation.
function prepareImport(payload) {
  const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const validCount = value => Number.isSafeInteger(value) && value >= 0 && value <= 1e9;
  const validDate = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(dayNumber(value)) && dateAt(dayNumber(value)) === value;
  const validKey = key => typeof key === "string" && /^(id|word):.+/s.test(key);
  const require = condition => { if (!condition) throw new Error("Invalid profile"); };
  const validAccuracy = entry => isObject(entry) && validCount(entry.attempts) &&
    validCount(entry.correct) && entry.correct <= entry.attempts;
  require(isObject(payload));
  require(payload.version === undefined || payload.version === 1 || payload.version === profileVersion);
  require(isObject(payload.progress) && validCount(payload.xp));
  const source = payload.version === profileVersion ? payload : migrateLegacy(payload);
  const profile = {...fresh(),...source};
  require(validCount(profile.streak) && (profile.last === "" || validDate(profile.last)));
  require(isObject(profile.daily) && (profile.daily.date === "" || validDate(profile.daily.date)) &&
    Array.isArray(profile.daily.keys) && profile.daily.keys.every(validKey));
  require(Array.isArray(profile.favorites) && profile.favorites.every(validKey));
  require(Array.isArray(profile.badges) && profile.badges.every(id => typeof id === "string"));
  require(isObject(profile.settings));
  for (const [key,value] of Object.entries(profile.settings)) {
    if (key === "theme") require(["light","dark","system"].includes(value));
    else if (Object.hasOwn(defaults,key)) require(typeof value === "boolean");
  }
  for (const key of ["best","progress","practice","modeStats","dailyHistory","freezes"]) require(isObject(profile[key]));
  for (const [key,entry] of Object.entries(profile.progress)) {
    require(validKey(key) && isObject(entry) && validCount(entry.box) && entry.box <= 5 &&
      validCount(entry.due) && validCount(entry.misses));
    for (const field of ["seen","learned","reviewed","lapsed"]) {
      if (entry[field] != null) require(validCount(entry[field]));
    }
    if (entry.credit != null) require(Number.isFinite(entry.credit) && entry.credit >= 0 && entry.credit < 1);
  }
  require(Object.entries(profile.best).every(([mode,value]) => Object.hasOwn(modes,mode) && validCount(value)));
  require(Object.entries(profile.modeStats).every(([mode,entry]) => Object.hasOwn(modes,mode) && validAccuracy(entry)));
  require(Object.entries(profile.practice).every(([date,entry]) => validDate(date) &&
    validAccuracy(entry) && validCount(entry.actions) && entry.actions >= entry.attempts));
  require(Object.entries(profile.dailyHistory).every(([date,entry]) => validDate(date) &&
    validAccuracy(entry) && validCount(entry.runs) && validCount(entry.score)));
  require(Object.entries(profile.freezes).every(([date,used]) => validDate(date) && validDate(used)));
  const result = Object.fromEntries(Object.keys(fresh()).map(key => [key,profile[key]]));
  result.settings = Object.fromEntries(Object.entries(defaults).map(([key,value]) => [key,profile.settings[key] ?? value]));
  return result;
}
function exportProgress() {
  const blob = new Blob([JSON.stringify(state.profile,null,2)],{type:"application/json"});
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `lexiquest-progress-${day()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href),5000);
}
const importDialog = document.querySelector("#import-dialog");
let pendingImport;
async function readImport(input) {
  const file = input.files[0];
  input.value = "";
  if (!file) return;
  const feedback = document.querySelector("#import-feedback");
  feedback.textContent = "";
  try {
    if (file.size > 5*1024*1024) throw new Error("Profile too large");
    pendingImport = prepareImport(JSON.parse(await file.text()));
    if (settings.open) importDialog.showModal();
    else pendingImport = null;
  } catch {
    pendingImport = null;
    feedback.textContent = "This file is too large or is not a supported LexiQuest profile.";
  }
}
importDialog.addEventListener("close",() => { pendingImport = null; });

const settingsLabels = {sound:"Sound effects",speech:"Text-to-speech",hearts:"Quiz lives",unlock:"Unlock all levels"};
function openSettings() {
  document.querySelector("#preferences").innerHTML = Object.entries(settingsLabels).map(([key,label]) =>
    `<label class="setting">${label}<input type="checkbox" data-setting="${key}" ${state.profile.settings[key] ? "checked" : ""}></label>`).join("");
  document.querySelector("#theme-setting").value = state.profile.settings.theme;
  document.querySelector("#import-feedback").textContent = "";
  settings.showModal();
}
function flipCard() {
  const s = state.session, card = document.querySelector(".flip");
  if (!card) return;
  s.flipped = !s.flipped;
  card.setAttribute("aria-pressed",s.flipped);
  card.querySelector(".face").setAttribute("aria-hidden",s.flipped);
  card.querySelector(".back").setAttribute("aria-hidden",!s.flipped);
  document.querySelectorAll("[data-action=rate]").forEach(control => {
    control.disabled = !s.flipped || s.rated.has(current().w.key);
    control.classList.toggle("primary",!control.disabled && control.dataset.value === "yes");
  });
}
function rerenderControl(action,value) {
  render();
  const selector = `[data-action="${action}"][data-value="${value}"]:not(:disabled)`;
  focusControl(document.querySelector(selector) ? selector : ".tiles button:not(:disabled), [data-action=check-tiles]");
}
function updateTiles(moveFocus = false) {
  const s = state.session;
  document.querySelector(".assembled").textContent = s.used.map(i => s.tiles[i]).join("") || "…";
  for (const control of document.querySelectorAll("[data-action=tile]")) {
    control.disabled = s.used.includes(Number(control.dataset.value));
  }
  if (moveFocus) focusControl(".tiles button:not(:disabled), [data-action=check-tiles]");
  saveRound();
}

const handlers = {
  home:() => navigate("home"),
  stats:() => navigate("stats"),
  bank:() => navigate("bank"),
  "word-detail":key => {
    if (!wordByKey.has(key)) return;
    state.bank.key = key;
    navigate("word");
  },
  "bank-page":delta => {
    state.bank.page += Number(delta);
    updateWordList();
    const control = document.querySelector(`[data-action=bank-page][data-value="${delta}"]:not(:disabled)`);
    (control || document.querySelector(".word-link"))?.focus();
  },
  favorite:key => {
    if (!wordByKey.has(key)) return;
    const list = state.profile.favorites;
    state.profile.favorites = list.includes(key) ? list.filter(item => item !== key) : [...list,key];
    save();
    if (state.screen === "bank") {
      updateWordList();
      focusControl(`[data-action=favorite][data-value="${CSS.escape(key)}"]`);
      if (document.activeElement === document.body) focusControl("#bank-query");
    } else render();
  },
  settings:openSettings,
  export:exportProgress,
  "confirm-import":() => {
    if (!pendingImport) return;
    state.profile = pendingImport;
    state.session = null;
    state.level = 1;
    saveRound();
    save();
    importDialog.close();
    settings.close();
    navigate("home");
    toast("Progress imported.");
  },
  theme:() => {
    state.profile.settings.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    save();
    applyTheme();
  },
  reset:() => resetDialog.showModal(),
  "confirm-reset":() => {
    const preferences = state.profile.settings;
    state.profile = {...fresh(),settings:preferences};
    state.session = null;
    saveRound();
    state.level = 1;
    clearTimeout(toastTimer);
    resetDialog.close();
    settings.close();
    save();
    navigate("home");
    toast("Progress reset.");
  },
  level:value => {
    const level = Number(value);
    if (levels.includes(level) && unlocked(level)) {
      state.level = level;
      rerenderControl("level",value);
    }
  },
  begin:value => { if (Object.hasOwn(modes,value)) begin(value); },
  retry:() => {
    state.level = state.session.level;
    begin(state.session.mode);
  },
  resume:() => {
    const s = state.session;
    if (!s || s.completed || s.mode === "speed") return;
    state.level = s.level;
    const paused = Date.now() - (s.pausedAt || Date.now());
    s.started += paused;
    s.since += paused;
    s.pausedAt = null;
    navigate("game");
    if (s.mode === "memory") clock = setInterval(updateClock,200);
  },
  "next-level":value => {
    const level = Number(value);
    if (!levels.includes(level) || !unlocked(level)) return;
    state.level = level;
    if (state.session.mode === "daily") navigate("home");
    else begin(state.session.mode);
  },
  flip:flipCard,
  "start-question":startQuestion,
  speak:() => pronounce(current().w),
  "speak-word":key => {
    const w = wordByKey.get(key);
    if (w) pronounce(w);
  },
  shuffle:() => {
    Object.assign(state.session,{questions:shuffle(state.session.questions),i:0,flipped:false,since:Date.now()});
    rerenderControl("shuffle","");
  },
  previous:() => flashMove(-1),
  "flash-next":() => flashMove(1),
  rate:value => rate(value === "yes"),
  option:value => accept(current().options[Number(value)]),
  next,
  entry:value => {
    state.session.entry = value;
    render();
    focusControl(value === "type" ? ".word-input" : ".tiles button:not(:disabled)");
  },
  "fill-entry":value => {
    state.session.fillEntry = value;
    render();
    focusControl(value === "type" ? ".word-input" : "[data-action=option]");
  },
  tile:value => {
    const index = Number(value), s = state.session;
    if (s.tiles[index] && !s.used.includes(index)) s.used.push(index);
    updateTiles(true);
  },
  undo:() => { state.session.used.pop(); updateTiles(); },
  clear:() => { state.session.used = []; updateTiles(); },
  "check-tiles":() => accept(state.session.used.map(i => state.session.tiles[i]).join("")),
  hint,
  memory:value => memoryPick(Number(value)),
  guess,
  share
};
document.addEventListener("click",event => {
  const control = event.target.closest("button[data-action]");
  if (!control || control.disabled) return;
  if (suppressClick && control.dataset.action === "option") return;
  handlers[control.dataset.action]?.(control.dataset.value);
});
document.addEventListener("submit",event => {
  if (event.target.id !== "answer-form") return;
  event.preventDefault();
  accept(new FormData(event.target).get("word"),"typed");
});
document.addEventListener("input",event => {
  if (event.target.id !== "bank-query") return;
  Object.assign(state.bank,{query:event.target.value,page:0});
  updateWordList();
});
document.addEventListener("change",event => {
  if (event.target.id === "progress-file") return void readImport(event.target);
  if (event.target.id === "theme-setting") {
    state.profile.settings.theme = event.target.value;
    save();
    applyTheme();
    return;
  }
  const filter = event.target.dataset.bank;
  if (filter) {
    state.bank[filter] = filter === "favorites" ? event.target.checked : event.target.value;
    state.bank.page = 0;
    updateWordList();
    return;
  }
  const key = event.target.dataset.setting;
  if (!Object.hasOwn(defaults,key)) return;
  state.profile.settings[key] = event.target.checked;
  if (key === "speech" && !event.target.checked) window.speechSynthesis?.cancel();
  save();
  render();
});
document.addEventListener("keydown",event => {
  if (state.screen !== "game" || !current() || state.session.intro || document.querySelector("dialog[open]") ||
      event.altKey || event.ctrlKey || event.metaKey || event.repeat ||
      event.target.closest("input,textarea,[contenteditable]")) return;
  const s = state.session;
  if (s.mode === "flash") {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      flashMove(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.code === "Space" && !event.target.closest("button:not(.flip)")) {
      event.preventDefault();
      flipCard();
    }
  } else if (s.mode === "hangman" && /^[a-z]$/i.test(event.key)) {
    guess(event.key.toUpperCase());
  } else if (/^[1-4]$/.test(event.key) && !(s.mode === "fill" && s.fillEntry === "type")) {
    accept(current().options[Number(event.key)-1]);
  }
});
let swipeStart, suppressClick = false;
app.addEventListener("pointerdown",event => {
  swipeStart = event.isPrimary && event.target.closest("[data-swipe]") ?
    {x:event.clientX,y:event.clientY,session:state.session} : null;
});
app.addEventListener("pointercancel",() => { swipeStart = null; });
app.addEventListener("pointerup",event => {
  if (!swipeStart) return;
  const {x,y,session} = swipeStart;
  swipeStart = null;
  const distance = event.clientX-x;
  if (state.screen !== "game" || state.session !== session || !current()?.swipe ||
      Math.abs(distance) < 55 || Math.abs(distance) <= Math.abs(event.clientY-y)) return;
  suppressClick = true;
  accept(distance > 0 ? "True" : "False");
  setTimeout(() => { suppressClick = false; },250);
});
state.profile = load();
state.session = restoreRound();
if (state.profile.version === profileVersion) {
  try {
    if (!localStorage.getItem(storeKey) && localStorage.getItem(legacyStoreKey)) save();
  } catch {}
}
render();

// file:// runs as a plain offline page. A hosted secure origin can install it.
if (location.protocol.startsWith("http") && window.isSecureContext && "serviceWorker" in navigator) {
  const manifest = document.createElement("link");
  manifest.rel = "manifest";
  manifest.href = "manifest.webmanifest";
  document.head.append(manifest);
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(error => {
      console.warn("Offline installation is unavailable.",error.message);
    });
  },{once:true});
}
