/* Дані для практичних вправ. Беруться лише ті слова, які є у словнику й уже вивчені.
   {p} — присвійний займенник під підмет (my / your / his / her / our / their). */

// Дієслова: [друга форма (V2), додаток до речення, стан (1 — дієслово стану: know, love…)]
const VERBS = {
  meet: ['met', '{p} friend'], say: ['said', 'hello'], speak: ['spoke', 'English'], ask: ['asked', 'a question'],
  answer: ['answered', 'the question'], repeat: ['repeated', 'the word'], understand: ['understood', 'the rule', 1],
  love: ['loved', 'music', 1], help: ['helped', '{p} mum'], call: ['called', '{p} brother'], visit: ['visited', '{p} grandma'],
  hug: ['hugged', '{p} sister'], eat: ['ate', 'an apple'], drink: ['drank', 'coffee'], cook: ['cooked', 'dinner'],
  download: ['downloaded', 'the app'], text: ['texted', '{p} friend'], click: ['clicked', 'the link'], charge: ['charged', '{p} phone'],
  'turn on': ['turned on', 'the light'], live: ['lived', 'in Kyiv', 1], know: ['knew', 'the answer', 1], sleep: ['slept', 'well'],
  rest: ['rested', 'at home'], wear: ['wore', 'a jacket'], 'put on': ['put on', '{p} coat'], 'take off': ['took off', '{p} shoes'],
  open: ['opened', 'the window'], close: ['closed', 'the door'], wash: ['washed', 'the dishes'], sit: ['sat', 'on the sofa'],
  'get up': ['got up', 'early'], brush: ['brushed', '{p} teeth'], go: ['went', 'to school'], come: ['came', 'home'],
  leave: ['left', 'the house'], work: ['worked', 'in an office'], read: ['read', 'a book'], write: ['wrote', 'a letter'],
  listen: ['listened', 'to music'], see: ['saw', 'a film'], hear: ['heard', 'a noise'], talk: ['talked', 'to {p} friend'],
  play: ['played', 'football'], walk: ['walked', 'in the park'], run: ['ran', 'in the park'], drive: ['drove', 'a car'],
  buy: ['bought', 'bread'], pay: ['paid', 'by card'], give: ['gave', 'a present'], take: ['took', 'a taxi'], make: ['made', 'a cake'],
  want: ['wanted', 'a new phone', 1], need: ['needed', 'help', 1], have: ['had', 'breakfast'], start: ['started', 'work'],
  finish: ['finished', 'work'], stop: ['stopped', 'the car'], wait: ['waited', 'for the bus'], find: ['found', 'the keys'],
  lose: ['lost', 'the keys'], bring: ['brought', 'some water'], send: ['sent', 'a message'], hate: ['hated', 'the rain', 1],
  learn: ['learned', 'English'], teach: ['taught', 'children'], remember: ['remembered', 'the word', 1], forget: ['forgot', 'the password'],
  cross: ['crossed', 'the street'], fly: ['flew', 'to Paris'], arrive: ['arrived', 'at the station'], change: ['changed', 'the plan'],
  sell: ['sold', 'the car'], choose: ['chose', 'a dress'], 'try on': ['tried on', 'a jacket'], travel: ['travelled', 'by train'],
  swim: ['swam', 'in the sea'], win: ['won', 'the game'], sing: ['sang', 'a song'], dance: ['danced', 'at the party'],
  draw: ['drew', 'a picture'], paint: ['painted', 'the wall'], do: ['did', 'homework'],
  // A2
  agree: ['agreed', 'with {p} friend'], argue: ['argued', 'with {p} brother'], forgive: ['forgave', '{p} friend'], trust: ['trusted', '{p} sister', 1],
  invite: ['invited', '{p} friends'], celebrate: ['celebrated', '{p} birthday'], apologise: ['apologised', 'to {p} mum'], promise: ['promised', 'to help'],
  share: ['shared', 'the cake'], believe: ['believed', '{p} friend', 1], guess: ['guessed', 'the answer'], imagine: ['imagined', 'the future'],
  decide: ['decided', 'to stay'], prefer: ['preferred', 'tea', 1], rent: ['rented', 'a flat'], tidy: ['tidied', '{p} room'], repair: ['repaired', 'the car'],
  decorate: ['decorated', 'the room'], move: ['moved', 'to a new flat'], feed: ['fed', 'the cat'], boil: ['boiled', 'water'], fry: ['fried', 'eggs'],
  bake: ['baked', 'bread'], mix: ['mixed', 'the eggs'], pour: ['poured', 'the milk'], add: ['added', 'some salt'], taste: ['tasted', 'the soup'],
  recover: ['recovered', 'quickly'], complain: ['complained', 'about the food'], order: ['ordered', 'a pizza'], deliver: ['delivered', 'the parcel'],
  wrap: ['wrapped', 'the present'], apply: ['applied', 'for the job'], earn: ['earned', 'money'], retire: ['retired', 'early'], pass: ['passed', 'the exam'],
  fail: ['failed', 'the test'], revise: ['revised', 'for the exam'], improve: ['improved', '{p} English'], practise: ['practised', 'the piano'],
  explain: ['explained', 'the rule'], cancel: ['cancelled', 'the trip'], upload: ['uploaded', 'a photo'], delete: ['deleted', 'the message'],
  save: ['saved', 'the file'], collect: ['collected', 'stamps'], introduce: ['introduced', '{p} friend'], translate: ['translated', 'the text'],
  search: ['searched', 'for the keys'],
};

// Іменники для There is / There are: місце, множина (якщо неправильна), u — незлічуваний
const PLACES = {
  fridge: 'in the fridge', table: 'on the table', room: 'in the room', bag: 'in the bag', park: 'in the park',
  street: 'on this street', class: 'in the classroom', city: 'in the city',
};
const NOUNS = {
  apple: ['fridge'], banana: ['fridge'], egg: ['fridge'], orange: ['fridge'], tomato: ['fridge', 'tomatoes'], potato: ['fridge', 'potatoes'],
  carrot: ['fridge'], sausage: ['fridge'], cake: ['table'], lemon: ['fridge'], onion: ['fridge'], cucumber: ['fridge'], bottle: ['fridge'],
  milk: ['fridge', 0, 'u'], water: ['fridge', 0, 'u'], juice: ['fridge', 0, 'u'], cheese: ['fridge', 0, 'u'], butter: ['fridge', 0, 'u'],
  meat: ['fridge', 0, 'u'], soup: ['fridge', 0, 'u'], jam: ['fridge', 0, 'u'], bread: ['table', 0, 'u'], sugar: ['table', 0, 'u'],
  salt: ['table', 0, 'u'], tea: ['table', 0, 'u'], coffee: ['table', 0, 'u'], rice: ['table', 0, 'u'],
  cup: ['table'], plate: ['table'], glass: ['table', 'glasses'], knife: ['table', 'knives'], fork: ['table'], spoon: ['table'],
  sandwich: ['table', 'sandwiches'], pizza: ['table'], biscuit: ['table'], cookie: ['table'],
  chair: ['room'], sofa: ['room'], bed: ['room'], lamp: ['room'], window: ['room'], door: ['room'], picture: ['room'],
  wardrobe: ['room'], shelf: ['room', 'shelves'], mirror: ['room'], clock: ['room'], armchair: ['room'], carpet: ['room'], TV: ['room'],
  shirt: ['bag'], dress: ['bag', 'dresses'], skirt: ['bag'], jacket: ['bag'], hat: ['bag'], sock: ['bag'], shoe: ['bag'],
  scarf: ['bag', 'scarves'], glove: ['bag'], sweater: ['bag'], belt: ['bag'], key: ['bag'], phone: ['bag'], book: ['bag'],
  pen: ['bag'], pencil: ['bag'], notebook: ['bag'], wallet: ['bag'], umbrella: ['bag'], 'T-shirt': ['bag'],
  tree: ['park'], flower: ['park'], bird: ['park'], dog: ['park'], cat: ['park'], bench: ['park', 'benches'], cow: ['park'],
  rabbit: ['park'], mouse: ['park', 'mice'], sheep: ['park', 'sheep'], duck: ['park'], horse: ['park'], fish: ['park', 'fish'],
  car: ['street'], bus: ['street', 'buses'], bike: ['street'], shop: ['street'], bank: ['street'], cafe: ['street'], hotel: ['street'],
  restaurant: ['street'], hospital: ['city'], museum: ['city'], station: ['city'], bridge: ['city', 'bridges'], house: ['street'],
  school: ['city'], park: ['city'], church: ['city', 'churches'], student: ['class'], teacher: ['class'], desk: ['class'],
  ruler: ['class'], map: ['class'], computer: ['class'], child: ['class', 'children'], man: ['street', 'men'], woman: ['street', 'women'],
};
const NUMS = ['two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'ten'];

// Прикметники для ступенів порівняння: [вищий, найвищий] — лише для неправильних/«more»; p — про людей
const ADJ_IRR = { good: ['better', 'best'], bad: ['worse', 'worst'], far: ['farther', 'farthest'] };
const ADJ_MORE = ['honest', 'generous', 'selfish', 'patient', 'jealous', 'worried', 'nervous', 'excited', 'relaxed', 'confident', 'crowded', 'interesting', 'boring', 'expensive', 'difficult', 'polite', 'serious', 'tired', 'handsome', 'beautiful', 'famous', 'popular', 'dangerous', 'comfortable', 'important', 'afraid', 'surprised', 'bored', 'scared', 'careful', 'useful'];
const ADJ_DOUBLE = ['big', 'hot', 'wet', 'fat', 'thin', 'sad', 'red', 'fit'];
const ADJ_LIST = ['good', 'bad', 'big', 'small', 'long', 'short', 'wide', 'narrow', 'high', 'heavy', 'tasty', 'sweet', 'hot', 'warm', 'cool',
  'cold', 'wet', 'dry', 'dark', 'light', 'old', 'young', 'tall', 'fat', 'thin', 'strong', 'weak', 'kind', 'happy', 'sad', 'angry', 'funny',
  'clever', 'lazy', 'quiet', 'friendly', 'polite', 'serious', 'tired', 'hungry', 'new', 'clean', 'dirty', 'calm', 'busy', 'easy', 'difficult',
  'fast', 'slow', 'cheap', 'expensive', 'interesting', 'boring', 'handsome', 'ugly', 'beautiful', 'far',
  'honest', 'generous', 'selfish', 'patient', 'rude', 'brave', 'proud', 'jealous', 'lonely', 'careful', 'worried', 'nervous', 'excited',
  'relaxed', 'confident', 'healthy', 'fit', 'fresh', 'spicy', 'crowded'];
const ADJ_PEOPLE = ['tall', 'fat', 'thin', 'strong', 'weak', 'kind', 'happy', 'sad', 'angry', 'funny', 'clever', 'lazy', 'quiet', 'friendly',
  'polite', 'serious', 'tired', 'hungry', 'calm', 'busy', 'old', 'young', 'handsome', 'ugly', 'beautiful',
  'honest', 'generous', 'selfish', 'patient', 'rude', 'brave', 'proud', 'jealous', 'lonely', 'careful', 'worried', 'nervous', 'excited', 'relaxed', 'confident', 'healthy', 'fit'];
const ADJ_THINGS = { big: 'bag', small: 'room', long: 'road', short: 'film', wide: 'street', narrow: 'street', high: 'mountain', heavy: 'bag',
  tasty: 'cake', sweet: 'cake', hot: 'tea', warm: 'jacket', cool: 'room', cold: 'water', wet: 'towel', dry: 'towel', dark: 'room',
  light: 'bag', new: 'phone', clean: 'room', dirty: 'car', easy: 'test', difficult: 'test', fast: 'car', slow: 'bus', cheap: 'phone',
  expensive: 'phone', interesting: 'book', boring: 'film', good: 'film', bad: 'film', far: 'shop', fresh: 'bread', spicy: 'soup', crowded: 'street' };

/* ===== «Слово через часи»: усі часи × форми × особи =====
   Дієслово змінюється саме; для прикметника працює be, для іменника — have. */
const DRILL = (() => {
  const PERS = ['I', 'you', 'he', 'she', 'we', 'they'], POS = { I: 'my', you: 'your', he: 'his', she: 'her', we: 'our', they: 'their' };
  const third = s => s === 'he' || s === 'she' || /^the /.test(s);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const low = s => s === 'I' ? 'I' : s;
  const s3 = v => { const [h, ...r] = v.split(' '); const x = h === 'have' ? 'has' : /(s|sh|ch|x|o|z)$/.test(h) ? h + 'es' : /[^aeiou]y$/.test(h) ? h.slice(0, -1) + 'ies' : h + 's'; return [x, ...r].join(' '); };
  const kind = en => VERBS[en] ? 'verb' : ADJ_LIST.includes(en) ? 'adj' : NOUNS[en] ? 'noun' : null;
  const tenses = [
    { id: 'present', name: 'Present Simple', hint: 'зараз, регулярно, завжди' },
    { id: 'past', name: 'Past Simple', hint: 'у минулому, вже закінчилось' },
    { id: 'future', name: 'Future Simple', hint: 'у майбутньому' },
  ];
  const forms = [['+', 'ствердження'], ['-', 'заперечення'], ['?', 'питання']];
  const subjects = (en, k) => k === 'adj' && !ADJ_PEOPLE.includes(en) ? ['the ' + (ADJ_THINGS[en] || 'thing')] : PERS;
  const kinds = {
    verb: { tag: 'Дієслово', col: '#8B7CFF', d: 'Змінюється саме слово (go → goes → went). Для питань і заперечень — помічники do / does / did / will.' },
    adj: { tag: 'Не дієслово · прикметник', col: '#3DDC97', d: 'Саме слово не змінюється. Речення тримає дієслово be: am / is / are → was / were → will be.' },
    noun: { tag: 'Не дієслово · іменник', col: '#FFC857', d: 'Саме слово не змінюється. Речення тримає дієслово have: have / has → had → will have.' },
  };
  function sentence(en, k, t, f, s){
    let w;
    if (k === 'verb'){
      const [v2, comp, stat] = VERBS[en], c = comp.replace('{p}', POS[s] || 'the');
      const tm = { present: stat ? '' : 'every day', past: stat ? 'last year' : 'yesterday', future: stat ? 'next year' : 'tomorrow' }[t];
      const tail = [c, tm].filter(Boolean);
      const aux = { present: third(s) ? ['does', 'doesn’t'] : ['do', 'don’t'], past: ['did', 'didn’t'], future: ['will', 'won’t'] }[t];
      if (f === '+') w = [s, t === 'present' ? (third(s) ? s3(en) : en) : t === 'past' ? v2 : 'will ' + en, ...tail];
      if (f === '-') w = [s, aux[1], en, ...tail];
      if (f === '?') w = [cap(aux[0]), low(s), en, ...tail];
    } else if (k === 'noun'){
      const [, , u] = NOUNS[en], an = /^[aeiou]/i.test(en) ? 'an' : 'a';
      const obj = (u ? (f === '+' ? 'some' : 'any') : an) + ' ' + en, tm = { present: '', past: 'yesterday', future: 'tomorrow' }[t];
      const aux = { present: third(s) ? ['does', 'doesn’t'] : ['do', 'don’t'], past: ['did', 'didn’t'], future: ['will', 'won’t'] }[t];
      const tail = [obj, tm].filter(Boolean);
      if (f === '+') w = [s, t === 'present' ? (third(s) ? 'has' : 'have') : t === 'past' ? 'had' : 'will have', ...tail];
      if (f === '-') w = [s, aux[1], 'have', ...tail];
      if (f === '?') w = [cap(aux[0]), low(s), 'have', ...tail];
    } else {
      const ppl = !/^the /.test(s), tm = { present: ppl ? 'today' : '', past: 'yesterday', future: 'tomorrow' }[t];
      const be = { present: s === 'I' ? 'am' : third(s) ? 'is' : 'are', past: s === 'I' || third(s) ? 'was' : 'were' }[t];
      const neg = { present: s === 'I' ? 'am not' : third(s) ? 'isn’t' : 'aren’t', past: s === 'I' || third(s) ? 'wasn’t' : 'weren’t' }[t];
      const tail = [en, tm].filter(Boolean);
      if (t === 'future'){
        if (f === '+') w = [s, 'will be', ...tail]; if (f === '-') w = [s, 'won’t be', ...tail]; if (f === '?') w = ['Will', low(s), 'be', ...tail];
      } else {
        if (f === '+') w = [s, be, ...tail]; if (f === '-') w = [s, neg, ...tail]; if (f === '?') w = [cap(be), low(s), ...tail];
      }
    }
    const txt = w.join(' ');
    return cap(txt) + (f === '?' ? '?' : '.');
  }
  return { tenses, forms, kind, subjects, sentence, kinds, lang: 'en' };
})();
