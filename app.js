// ======= PASTE YOUR VOCABULARY DATA HERE =======
// Each entry needs word, meaning and a positive numeric level. id, partOfSpeech,
// example, synonyms and antonyms are optional. Add entries with level: 4, etc.
const vocabularyDb = [
  {id:1,level:1,word:"Brisk",partOfSpeech:"adjective",meaning:"Quick and energetic",example:"We took a brisk walk before breakfast.",synonyms:["swift","lively"],antonyms:["slow","sluggish"]},
  {id:2,level:1,word:"Scarce",partOfSpeech:"adjective",meaning:"Available in smaller amounts than needed",example:"Fresh water was scarce on the island.",synonyms:["rare","limited"],antonyms:["abundant","plentiful"]},
  {id:3,level:1,word:"Mend",partOfSpeech:"verb",meaning:"To fix something damaged",example:"She learned to mend a torn pocket.",synonyms:["repair","restore"],antonyms:["break","damage"]},
  {id:4,level:1,word:"Timid",partOfSpeech:"adjective",meaning:"Easily frightened or lacking confidence",example:"The timid kitten hid under the chair.",synonyms:["shy","fearful"],antonyms:["bold","confident"]},
  {id:5,level:2,word:"Resilient",partOfSpeech:"adjective",meaning:"Able to recover after difficult conditions",example:"The resilient seedlings survived a late frost.",synonyms:["adaptable","hardy"],antonyms:["fragile","vulnerable"]},
  {id:6,level:2,word:"Candid",partOfSpeech:"adjective",meaning:"Honest and direct in expression",example:"Her candid reply helped resolve the dispute.",synonyms:["frank","forthright"],antonyms:["evasive","guarded"]},
  {id:7,level:2,word:"Mitigate",partOfSpeech:"verb",meaning:"To make something less severe or harmful",example:"Shade trees mitigate the effects of summer heat.",synonyms:["alleviate","lessen"],antonyms:["aggravate","intensify"]},
  {id:8,level:2,word:"Lucid",partOfSpeech:"adjective",meaning:"Clear and easy to understand",example:"The guide gave a lucid account of the experiment.",synonyms:["coherent","intelligible"],antonyms:["obscure","confusing"]},
  {id:9,level:3,word:"Ephemeral",partOfSpeech:"adjective",meaning:"Lasting for a very short time",example:"The snow left an ephemeral pattern on the warm pavement.",synonyms:["fleeting","transient"],antonyms:["enduring","permanent"]},
  {id:10,level:3,word:"Equivocal",partOfSpeech:"adjective",meaning:"Open to more than one interpretation",example:"His equivocal answer left the committee uncertain.",synonyms:["ambiguous","indefinite"],antonyms:["explicit","unequivocal"]},
  {id:11,level:3,word:"Obdurate",partOfSpeech:"adjective",meaning:"Stubbornly refusing to change an opinion or decision",example:"The obdurate official refused to reconsider the policy.",synonyms:["inflexible","unyielding"],antonyms:["yielding","compliant"]},
  {id:12,level:3,word:"Assiduous",partOfSpeech:"adjective",meaning:"Showing careful and persistent effort",example:"Assiduous research uncovered the missing records.",synonyms:["diligent","industrious"],antonyms:["negligent","idle"]}
];

// Data and randomization
const normalize = value => String(value ?? "").trim().normalize("NFC").toLowerCase();
const escape = value => String(value ?? "").replace(/[&<>"']/g, char =>
  ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
const distinct = values => [...new Map(values.map(value => [normalize(value), value])).values()];
const terms = values => distinct(Array.isArray(values) ? values.map(v => String(v ?? "").trim()).filter(Boolean) : []);
const words = vocabularyDb.filter(w => normalize(w?.word) && normalize(w?.meaning)).map(w => ({
  ...w, word:String(w.word).trim(), meaning:String(w.meaning).trim(),
  level:Number.isInteger(+w.level) && +w.level > 0 ? +w.level : 1,
  key:JSON.stringify([w.id ?? null, +w.level || 1, normalize(w.word), normalize(w.meaning)]),
  synonyms:terms(w.synonyms), antonyms:terms(w.antonyms)
}));
const levels = [...new Set([1,2,3,...words.map(w => w.level)])].sort((a,b) => a-b);
const levelName = level => ({1:"Beginner",2:"Intermediate",3:"Advanced"})[level] || `Level ${level}`;
const levelWords = level => words.filter(w => w.level === level);
const letters = w => Array.from(w.word.toUpperCase());
const letterWord = w => /^[a-z]+$/i.test(w.word);
const related = distinct(words.flatMap(w => [...w.synonyms,...w.antonyms]));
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
const storeKey = "lexiquest-v1";
const defaults = {light:false,sound:true,speech:true,hearts:false,unlock:false};
const fresh = () => ({xp:0,streak:0,last:"",daily:{date:"",keys:[]},progress:{},best:{},badges:[],settings:{...defaults}});
function load() {
  const initial = fresh();
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey));
    return saved ? {...initial,...saved,settings:{...defaults,...saved.settings}} : initial;
  } catch { return initial; }
}
const state = {screen:"home",level:1,session:null,profile:load()};
const save = () => { try { localStorage.setItem(storeKey,JSON.stringify(state.profile)); } catch {} };
const record = w => state.profile.progress[w.key] || {box:0,due:0,misses:0};
const mastered = list => new Set(list.filter(w => record(w).box >= 3).map(w => w.key)).size;
const rank = xp => xp >= 3000 ? "Lexicon Master" : xp >= 1200 ? "Wordsmith" : xp >= 350 ? "Scholar" : "Novice";
const streakToday = () => dayNumber(day()) - dayNumber(state.profile.last) <= 1 ? state.profile.streak : 0;
const unlocked = level => {
  if (state.profile.settings.unlock) return true;
  return levels.slice(0,levels.indexOf(level)).every(previous => {
    const pool = levelWords(previous);
    return !pool.length || mastered(pool) / pool.length >= .7;
  });
};
const badges = [
  ["perfect","First Perfect Round"],["week","7-Day Streak"],["century","100 Words Mastered"]
];
function award(id) {
  if (state.profile.badges.includes(id)) return;
  state.profile.badges.push(id);
  toast(`Trophy unlocked · ${badges.find(([key]) => key === id)[1]}`);
}
function track(w, correct) {
  const profile = state.profile;
  const today = day();
  if (profile.last !== today) {
    profile.streak = streakToday() + 1;
    profile.last = today;
  }
  if (profile.daily.date !== today) profile.daily = {date:today,keys:[]};
  if (correct && !profile.daily.keys.includes(w.key)) profile.daily.keys.push(w.key);
  const before = record(w);
  const available = levels.filter(unlocked);
  const box = correct ? Math.min(5,before.box+1) : 1;
  profile.progress[w.key] = {
    box, due:dayNumber(today) + (correct ? [0,1,2,4,8,16][box] : 0),
    misses:correct ? Math.max(0,before.misses-1) : before.misses+1
  };
  if (profile.streak >= 7) award("week");
  if (mastered(words) >= 100) award("century");
  if (levels.some(level => unlocked(level) && !available.includes(level))) {
    toast("New level unlocked!");
    confetti();
  }
}

// Game catalog and question generation
const modes = {
  flash:["◫","Flashcards","Flip, listen and rate your recall."],
  quiz:["✦","Synonym & Antonym Quiz","Choose the closest or opposite meaning."],
  retrieval:["⌨","Word Retrieval","Recall the word from its definition."],
  speed:["ϟ","Speed Round","Build a combo in 60 seconds."],
  memory:["▦","Memory Match","Pair each word with its definition."],
  hangman:["♥","Hangman","Guess the letters before your hearts run out."],
  fill:["＿","Fill in the Blank","Use the sentence to find the missing word."],
  blitz:["↔","True or False Blitz","Tap or swipe to judge a synonym pair."],
  daily:["☀","Daily Challenge","Play today's ten mixed questions."],
  review:["↻","Review Mode","Practice missed words and due reviews."]
};
function choice(w, types, random) {
  const kinds = shuffle(types.filter(type => w[type].length),random);
  for (const type of kinds) {
    const valid = new Set([w.word,...w.synonyms,...w.antonyms].map(normalize));
    const other = shuffle(related.filter(term => !valid.has(normalize(term))),random).slice(0,3);
    const answer = shuffle(w[type],random)[0];
    const label = type === "synonyms" ? "synonym" : "antonym";
    return {w,answer,options:shuffle([answer,...other],random),prompt:`What is a ${label} for ${w.word}?`,note:`${answer} is a ${label} of ${w.word}.`};
  }
  return null;
}
function blank(w, random) {
  const pattern = w.word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
  const sentence = String(w.example ?? "").replace(new RegExp(`(?<![\\p{L}\\p{N}])${pattern}(?![\\p{L}\\p{N}])`,"giu"),"______");
  if (sentence === w.example || !sentence.includes("______")) return null;
  const other = shuffle(distinct(words.map(v => v.word)).filter(v => normalize(v) !== normalize(w.word)),random).slice(0,3);
  return {w,answer:w.word,prompt:sentence,options:other.length ? shuffle([w.word,...other],random) : []};
}
function truth(w, random = Math.random) {
  const yes = shuffle(w.synonyms,random)[0];
  const valid = new Set([w.word,...w.synonyms].map(normalize));
  const no = shuffle(w.antonyms.filter(v => !valid.has(normalize(v))),random)[0] || shuffle(related.filter(v => !valid.has(normalize(v))),random)[0];
  if (!yes) return null;
  const term = !no || random() < .5 ? yes : no;
  const correct = term === yes;
  return {w,answer:correct ? "True" : "False",options:["True","False"],swipe:true,
    prompt:`Is “${term}” a synonym of “${w.word}”?`,note:correct ? `${term} has a similar meaning.` : `A synonym is ${yes}.`};
}
const definition = w => ({w,answer:w.word,prompt:w.meaning,options:[]});
function chooseQuestion(mode,w,random = Math.random) {
  if (mode === "blitz") return truth(w,random);
  if (mode === "fill") return blank(w,random);
  if (["quiz","speed"].includes(mode)) return choice(w,["synonyms","antonyms"],random);
  return definition(w);
}
function dailyQuestions(date) {
  const random = seeded(date);
  const pool = shuffle(words,random);
  if (!pool.length) return [];
  return Array.from({length:10},(_,i) => {
    const w = pool[i % pool.length];
    const mode = ["quiz","retrieval","fill","blitz"][i % 4];
    return chooseQuestion(mode,w,random) || definition(w);
  });
}
function reviewWords(pool) {
  const today = dayNumber(day());
  const due = pool.filter(w => record(w).due <= today);
  return shuffle(due.length ? due : pool).sort((a,b) =>
    record(b).misses - record(a).misses || record(a).box - record(b).box);
}
function begin(mode) {
  clearClock();
  const date = day();
  const pool = levelWords(state.level);
  const ordered = mode === "review" ? reviewWords(pool) : shuffle(pool);
  const questions = mode === "daily" ? dailyQuestions(date) :
    ordered.filter(w => mode !== "hangman" || letterWord(w))
      .map(w => chooseQuestion(mode,w)).filter(Boolean);
  const limit = mode === "memory" ? questions.slice(0,6) : questions.slice(0,12);
  const cards = mode === "memory" ? shuffle(limit.flatMap(({w},i) =>
    [{pair:i,w,label:w.word},{pair:i,w,label:w.meaning}])) : [];
  state.session = {
    mode,date,questions:limit,cards,i:0,score:0,xp:0,streak:0,correct:0,attempts:0,
    lives:3,missed:new Map(),started:Date.now(),since:Date.now(),answered:false,
    flipped:false,rated:new Set(),entry:"type",hint:"",hintCount:0,tiles:[],used:[],
    guesses:new Set(),open:[],matches:new Set(),moves:0,memoryLocked:false
  };
  prepareTiles();
  navigate("game");
  if (limit.length && ["speed","memory"].includes(mode)) clock = setInterval(updateClock,200);
}
const current = () => state.session.questions[state.session.i];
const combo = streak => Math.min(5,1+Math.floor(streak/2));
const elapsed = start => Math.floor((Date.now()-start)/1000);
function score(w, correct) {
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
  track(w,correct);
  if (rank(state.profile.xp) !== oldRank) {
    toast(`Rank up · ${rank(state.profile.xp)}`);
    confetti();
  }
  sound(correct);
  save();
}
const lifeMode = () => state.profile.settings.hearts && ["quiz","fill","blitz","daily"].includes(state.session.mode);
function accept(answer) {
  const s = state.session, q = current();
  if (!q || s.answered || !normalize(answer)) return;
  if (s.mode === "speed" && elapsed(s.started) >= 60) return finish();
  s.answered = true;
  s.selected = normalize(answer);
  s.result = s.selected === normalize(q.answer);
  score(q.w,s.result);
  render();
  focus("[data-action=next]");
  if (["speed","blitz"].includes(s.mode)) schedule(s,s.result ? 380 : 800,() => {
    if (current() === q) next();
  });
}
function prepareTiles() {
  const s = state.session, w = current()?.w;
  s.tiles = w && letterWord(w) ? shuffle(letters(w)) : [];
  if (s.tiles.length > 1 && s.tiles.join("") === w.word.toUpperCase()) s.tiles.reverse();
  s.used = [];
}
function next() {
  const s = state.session;
  if (!s.answered) return;
  if ((lifeMode() && s.lives <= 0) || (s.mode === "speed" && elapsed(s.started) >= 60)) return finish();
  if (++s.i >= s.questions.length) {
    if (s.mode !== "speed") return finish();
    const last = s.questions.at(-1).w;
    const more = shuffle(levelWords(state.level)).map(w => chooseQuestion("speed",w)).filter(Boolean);
    if (more.length > 1 && more[0].w === last) more.push(more.shift());
    s.questions = more;
    s.i = 0;
  }
  Object.assign(s,{answered:false,selected:"",hint:"",hintCount:0,since:Date.now(),guesses:new Set()});
  prepareTiles();
  render();
  focus(".word-input, .prompt");
}
function flashMove(delta) {
  const s = state.session;
  if (s.i + delta < 0) return;
  if (s.i + delta >= s.questions.length) return finish();
  s.i += delta;
  s.flipped = false;
  s.since = Date.now();
  render();
  focus(".flip");
}
function rate(correct) {
  const s = state.session, {w} = current();
  if (!s.flipped || s.rated.has(w.key)) return;
  s.rated.add(w.key);
  score(w,correct);
  flashMove(1);
}
function memoryPick(index) {
  const s = state.session, card = s.cards[index];
  if (!card || s.memoryLocked || s.open.includes(index) || s.matches.has(card.pair)) return;
  s.open.push(index);
  if (s.open.length < 2) return render();
  s.moves++;
  const first = s.cards[s.open[0]];
  if (first.pair === card.pair) {
    s.matches.add(card.pair);
    s.open = [];
    score(card.w,true);
    s.since = Date.now();
    if (s.matches.size === s.cards.length / 2) return finish();
    render();
    focus(".board button:not(:disabled)");
  } else {
    score(first.w,false);
    s.memoryLocked = true;
    render();
    schedule(s,800,() => {
      const retryIndex = s.open[0];
      s.open = [];
      s.memoryLocked = false;
      render();
      focus(`[data-action=memory][data-value="${retryIndex}"]`);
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
  focus(".tiles button:not(:disabled)");
}
const mistakes = () => [...state.session.guesses].filter(char => !current().w.word.toUpperCase().includes(char)).length;
function hint(kind) {
  const s = state.session, w = current().w;
  if (s.answered) return;
  const message = kind === "letter" ? `Starts with ${Array.from(w.word)[0]}.` : String(w.partOfSpeech || "");
  if (!message || s.hint.includes(message)) return;
  s.hint = [s.hint,message].filter(Boolean).join(" · ");
  s.hintCount++;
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
  save();
  navigate("results");
}

// Rendering
const app = document.querySelector("#app");
const settings = document.querySelector("#settings");
const confirm = document.querySelector("#confirm");
const button = (text, action, value = "", attributes = "") =>
  `<button type="button" data-action="${action}" data-value="${escape(value)}" ${attributes}>${text}</button>`;
const bar = (part,total,label) =>
  `<span class="bar" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${total || 1}" aria-valuenow="${part}"><i style="width:${total ? 100*part/total : 0}%"></i></span>`;
const focus = selector => document.querySelector(selector)?.focus({preventScroll:true});
function navigate(screen) {
  if (screen !== "game") clearClock();
  state.screen = screen;
  render(true);
  app.focus({preventScroll:true});
  window.scrollTo(0,0);
  if (screen === "results") animateTotal();
}
function render(enter = false) {
  document.documentElement.dataset.theme = state.profile.settings.light ? "light" : "dark";
  const markup = {home:homeView,stats:statsView,game:gameView,results:resultsView}[state.screen]();
  app.innerHTML = `<div${enter ? ' class="enter"' : ''}>${markup}</div>`;
  if (app.querySelector("#clock")) updateClock();
}
function homeView() {
  const {profile} = state;
  if (!unlocked(state.level)) state.level = levels.find(unlocked) || 1;
  const goal = profile.daily.date === day() ? profile.daily.keys.length : 0;
  return `<section class="hero"><div>
    <p class="eyebrow">${rank(profile.xp)}</p>
    <h1>Welcome to LexiQuest</h1>
    <p>Learn new words and put your recall to the test.</p>
    <div class="metrics"><span class="gold">⚡ ${profile.xp} XP</span>
      <span><span class="flame" aria-hidden="true">🔥</span> ${streakToday()} day streak</span>
      <span>◆ ${mastered(words)} mastered</span></div>
    </div><div class="ring" style="--goal:${Math.min(goal*10,100)}" aria-label="Daily goal: ${goal} of 10 words"><div><strong>${goal}/10</strong><small>Daily goal</small></div></div>
    </section><section class="group"><h2>Choose your level</h2><div class="grid">${levels.map(level => {
      const pool = levelWords(level), count = mastered(pool), open = unlocked(level);
      return button(`<small>${!open ? "Locked · 70% mastery required" : state.level === level ? "Selected" : "Unlocked"}</small>
        <strong>${levelName(level)}</strong>${bar(count,pool.length,"Mastery")}
        <small>${count} / ${pool.length} mastered</small>`,"level",level,
        `class="level" aria-pressed="${state.level === level}" ${open ? "" : "disabled"}`);
    }).join("")}</div></section>
    <section class="group"><div class="line"><h2>Choose a game</h2><p class="muted">${levelName(state.level)} · ${levelWords(state.level).length} words</p></div>
    <div class="grid">${Object.entries(modes).map(([id,[icon,title,description]]) =>
      button(`<span class="icon" aria-hidden="true">${icon}</span><strong>${title}</strong><small>${description}</small>`,"begin",id,'class="mode"')).join("")}</div></section>`;
}
function gameView() {
  const s = state.session;
  const label = modes[s.mode][1];
  if (!s.questions.length) return `<section class="game">${button("← Back","home")}<div class="panel"><h1>${label}</h1><p>No playable words for this game yet. Try another mode or add vocabulary with the needed word fields.</p></div></section>`;
  const counter = s.mode === "memory" ? `${s.matches.size} / ${s.questions.length} pairs · ${s.moves} moves` :
    s.mode === "speed" ? `${s.attempts} answered` : `${s.i+1} / ${s.questions.length}`;
  const part = s.mode === "memory" ? s.matches.size : s.i + Number(s.mode === "flash" || s.answered);
  const content = s.mode === "flash" ? flashView() : s.mode === "memory" ? memoryView() : questionView();
  return `<section class="game"><div class="line">${button("← Back","home")}<div class="metrics">
    <span>${counter}</span><span class="gold"><b class="score">${s.score}</b> pts</span>
    <span>x${combo(s.streak)} · ${s.streak} streak</span>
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
      <span class="face" aria-hidden="${s.flipped}"><strong>${escape(w.word)}</strong><small>${escape(w.partOfSpeech)}</small></span>
      <span class="face back" aria-hidden="${!s.flipped}"><strong>${escape(w.meaning)}</strong>
      ${w.example ? `<em>${escape(w.example)}</em>` : ""}
      <small>Synonym · ${escape(w.synonyms[0] || "—")}　 Antonym · ${escape(w.antonyms[0] || "—")}</small></span></span>`,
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
    return button(match || open ? escape(card.label) : "◇","memory",i,
      `class="${match ? "good" : open ? "" : "hidden-card"}" ${match || open || s.memoryLocked ? "disabled" : ""}
      aria-label="${match || open ? escape(card.label) : "Hidden card " + (i+1)}"`);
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
    <h2 class="prompt" tabindex="-1">${escape(q.prompt)}</h2>${toggle}${input}
    ${s.answered ? `<div class="feedback ${s.result ? "good" : "bad"}" role="status">
      <strong>${s.result ? "Correct!" : "Answer · " + escape(q.answer)}</strong> ${escape(q.note || q.w.meaning)}
      </div>${button("Continue →","next","",'class="primary"')}` : ""}</div>`;
}
function optionsView(q) {
  const s = state.session;
  return `<div class="options">${q.options.map((option,i) => {
    const key = normalize(option);
    const tone = !s.answered ? "" : key === normalize(q.answer) ? "good" : key === s.selected ? "bad" : "";
    return button(`<span class="key" aria-hidden="true">${i+1}</span>${escape(option)}`,"option",i,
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
    ${tiles ? `<p class="assembled" aria-label="Built word">${s.used.map(i => escape(s.tiles[i])).join("") || "…"}</p>
    <div class="tiles">${s.tiles.map((letter,i) => button(escape(letter),"tile",i,s.used.includes(i) ? "disabled" : "")).join("")}</div>
    <div class="actions">${button("Undo","undo")}${button("Clear","clear")}${button("Check","check-tiles","",'class="primary"')}</div>` :
    answerForm}
    <div class="actions group">${button("First letter (−5)","hint","letter")}
    ${w.partOfSpeech ? button("Part of speech (−5)","hint","speech") : ""}</div>
    ${s.hint ? `<p class="muted" role="status">${escape(s.hint)}</p>` : ""}`;
}
function hangView() {
  const s = state.session, hearts = 6-mistakes();
  return `<p class="gold" aria-label="${hearts} hearts left">${"♥".repeat(hearts)}${"♡".repeat(6-hearts)}</p>
    <p class="assembled">${letters(current().w).map(char => s.guesses.has(char) ? char : "_").join(" ")}</p>
    <div class="tiles">${Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ",char =>
      button(char,"guess",char,s.answered || s.guesses.has(char) ? "disabled" : "")).join("")}</div>`;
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
      `<p>${modes[mode][1]} · ${value} pts</p>`).join("") || "<p>Play a round to record a score.</p>"}</section>`;
}
function resultsView() {
  const s = state.session, percent = accuracy(s);
  const stars = !s.attempts ? 0 : percent >= 90 ? 3 : percent >= 65 ? 2 : 1;
  const following = levels.slice(levels.indexOf(state.level)+1).find(level => unlocked(level) && levelWords(level).length);
  return `<section class="game panel"><p class="eyebrow">${modes[s.mode][1]}</p><h1>Round complete</h1>
    <p class="stars" aria-label="${stars} out of 3 stars">${"★".repeat(stars)}${"☆".repeat(3-stars)}</p>
    <div class="metrics"><span><b class="score" data-total="${s.score}">${s.score}</b> points</span>
      <span>${percent}% accuracy</span><span>+${s.xp} XP</span></div>
    <div class="group"><h2>Words to review</h2><p>${[...s.missed.values()].map(escape).join(" · ") || "No missed words this round."}</p></div>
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
function speak() {
  if (!state.profile.settings.speech) return toast("Pronunciation is off in Settings.");
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return toast("Pronunciation is unavailable in this browser.");
  const utterance = new SpeechSynthesisUtterance(current().w.word);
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
const settingsLabels = {light:"Light mode",sound:"Sound effects",speech:"Text-to-speech",hearts:"Quiz lives",unlock:"Unlock all levels"};
function openSettings() {
  document.querySelector("#preferences").innerHTML = Object.entries(settingsLabels).map(([key,label]) =>
    `<label class="setting">${label}<input type="checkbox" data-setting="${key}" ${state.profile.settings[key] ? "checked" : ""}></label>`).join("");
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
  focus(document.querySelector(selector) ? selector : ".tiles button:not(:disabled), [data-action=check-tiles]");
}
const handlers = {
  home:() => navigate("home"),
  stats:() => navigate("stats"),
  settings:openSettings,
  reset:() => confirm.showModal(),
  "confirm-reset":() => {
    const preferences = state.profile.settings;
    state.profile = {...fresh(),settings:preferences};
    state.session = null;
    state.level = 1;
    clearTimeout(toastTimer);
    confirm.close();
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
  retry:() => begin(state.session.mode),
  "next-level":value => {
    const level = Number(value);
    if (!levels.includes(level) || !unlocked(level)) return;
    state.level = level;
    if (state.session.mode === "daily") navigate("home");
    else begin(state.session.mode);
  },
  flip:flipCard,
  speak,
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
    focus(value === "type" ? ".word-input" : ".tiles button:not(:disabled)");
  },
  "fill-entry":value => {
    state.session.fillEntry = value;
    render();
    focus(value === "type" ? ".word-input" : "[data-action=option]");
  },
  tile:value => {
    const index = Number(value), s = state.session;
    if (s.tiles[index] && !s.used.includes(index)) s.used.push(index);
    rerenderControl("tile",value);
  },
  undo:() => { state.session.used.pop(); rerenderControl("undo",""); },
  clear:() => { state.session.used = []; rerenderControl("clear",""); },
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
  accept(new FormData(event.target).get("word"));
});
document.addEventListener("change",event => {
  const key = event.target.dataset.setting;
  if (!Object.hasOwn(defaults,key)) return;
  state.profile.settings[key] = event.target.checked;
  if (key === "speech" && !event.target.checked) window.speechSynthesis?.cancel();
  save();
  render();
});
document.addEventListener("keydown",event => {
  if (state.screen !== "game" || !current() || settings.open || confirm.open ||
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
render();
if (location.protocol.startsWith("http") && navigator.onLine) {
  document.head.append(document.querySelector("#tailwind").content.cloneNode(true));
}
