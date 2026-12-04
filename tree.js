/* Дерево часів у «Правилах»: час → з дієсловом / без дієслова → ствердження, заперечення, питання.
   Листок: s — коротко для комірки, b — блоки, як в уроках (f — формула, tbl — таблиця, ex — приклад, tip, warn). */
const SIMPLE = {
  title: 'Simple', sub: 'Past · Present · Future — усе в одному дереві', icon: '🌳', color: '#8B7CFF', root: 'Simple',
  tenses: [
    { id: 'past', name: 'Past', icon: '⏳', color: '#FF7A8A', sub: 'вчора', lessons: ['past'], eg: { verb: 'I worked', be: 'I was happy' },
      b: [{ t: 'p', s: 'Дія або стан **закінчилися** в минулому.' }, { t: 'tip', s: 'yesterday, last week, two days ago, in 2010' }] },
    { id: 'present', name: 'Present', icon: '🔁', color: '#8B7CFF', sub: 'завжди', lessons: ['present'], eg: { verb: 'I work', be: 'I am happy' },
      b: [{ t: 'p', s: 'Звички, факти, розклад — те, що відбувається **регулярно** або є правдою зараз.' }, { t: 'tip', s: 'every day, usually, often, always, never, on Mondays' }] },
    { id: 'future', name: 'Future', icon: '🚀', color: '#3DA9FC', sub: 'завтра', lessons: ['future'], eg: { verb: 'I will work', be: 'I will be happy' },
      b: [{ t: 'p', s: 'Рішення в момент розмови, обіцянки, прогнози.' }, { t: 'tip', s: 'tomorrow, next week, soon, I think…' }] },
  ],
  branches: [
    { id: 'verb', name: 'З дієсловом', icon: '⚙️', d: 'Хтось **щось робить**: work, go, read. Питання й заперечення будує помічник: do / does, did, will.' },
    { id: 'be', name: 'Без дієслова', icon: '🙂', d: 'Хтось **є кимось, якимось або десь**: лікар, щасливий, удома. Дії немає, тому речення тримає **to be**.' },
  ],
  leaf: {
    past: {
      verb: {
        '+': { s: 'worked', b: [{ t: 'f', s: 'Підмет + дієслово **V2**' }, { t: 'tbl', rows: [['правильні', 'work → work**ed**, study → stud**ied**, stop → stop**ped**'], ['неправильні', 'go → **went**, see → **saw**, eat → **ate**']] }, { t: 'p', s: 'Форма однакова для всіх осіб.' },
          { t: 'ex', s: ['I worked yesterday.', 'Я працював учора.'] }, { t: 'ex', s: ['She went to the cinema last week.', 'Вона ходила в кіно минулого тижня.'] }] },
        '-': { s: 'didn’t work', b: [{ t: 'f', s: 'Підмет + **didn’t** + дієслово' }, { t: 'ex', s: ['I didn’t work yesterday.', 'Я не працював учора.'] }, { t: 'ex', s: ['She didn’t go to the cinema.', 'Вона не ходила в кіно.'] },
          { t: 'warn', s: 'Минуле вже показує did, тож дієслово повертається до початкової форми: didn’t **go** (не went).' }] },
        '?': { s: 'Did … work?', b: [{ t: 'f', s: '**Did** + підмет + дієслово?' }, { t: 'ex', s: ['Did you work yesterday?', 'Ти працював учора?'] }, { t: 'ex', s: ['Did she go to the cinema?', 'Вона ходила в кіно?'] },
          { t: 'ex', s: ['Where did you go?', 'Куди ти ходив?'] }, { t: 'tbl', rows: [['так', 'Yes, I **did**.'], ['ні', 'No, I **didn’t**.']] }] },
      },
      be: {
        '+': { s: 'was / were', b: [{ t: 'f', s: 'Підмет + **was / were** + хто, який, де' }, { t: 'tbl', rows: [['I / he / she / it', '**was**'], ['you / we / they', '**were**']] }, { t: 'ex', s: ['I was happy.', 'Я був щасливий.'] }, { t: 'ex', s: ['They were at home.', 'Вони були вдома.'] }] },
        '-': { s: 'wasn’t / weren’t', b: [{ t: 'f', s: 'Підмет + **wasn’t / weren’t** + …' }, { t: 'tbl', rows: [['I / he / she / it', '**wasn’t**'], ['you / we / they', '**weren’t**']] }, { t: 'ex', s: ['He wasn’t at school.', 'Його не було в школі.'] }, { t: 'ex', s: ['We weren’t ready.', 'Ми не були готові.'] },
          { t: 'warn', s: 'З to be помічник did не потрібен: I **wasn’t** tired (не didn’t be).' }] },
        '?': { s: 'Was … ?', b: [{ t: 'f', s: '**Was / Were** + підмет + …?' }, { t: 'ex', s: ['Was she tired?', 'Вона була втомлена?'] }, { t: 'ex', s: ['Were they at the party?', 'Вони були на вечірці?'] }, { t: 'ex', s: ['Where were you?', 'Де ти був?'] },
          { t: 'tbl', rows: [['так', 'Yes, she **was**. / Yes, they **were**.'], ['ні', 'No, she **wasn’t**. / No, they **weren’t**.']] }] },
      },
    },
    present: {
      verb: {
        '+': { s: 'work / works', b: [{ t: 'f', s: 'Підмет + дієслово (he / she / it → **+ s**)' }, { t: 'tbl', rows: [['I / you / we / they', 'work'], ['he / she / it', 'work**s**']] }, { t: 'ex', s: ['I work every day.', 'Я працюю щодня.'] }, { t: 'ex', s: ['She works in an office.', 'Вона працює в офісі.'] },
          { t: 'tip', s: 'go → goes, watch → watches, study → studies, have → has' }] },
        '-': { s: 'don’t work', b: [{ t: 'f', s: 'Підмет + **don’t / doesn’t** + дієслово' }, { t: 'tbl', rows: [['I / you / we / they', '**don’t** work'], ['he / she / it', '**doesn’t** work']] }, { t: 'ex', s: ['I don’t work on Sundays.', 'Я не працюю в неділю.'] }, { t: 'ex', s: ['She doesn’t like coffee.', 'Вона не любить каву.'] },
          { t: 'warn', s: 'Закінчення -s забирає собі doesn’t: She doesn’t **like** (не likes).' }] },
        '?': { s: 'Do … work?', b: [{ t: 'f', s: '**Do / Does** + підмет + дієслово?' }, { t: 'tbl', rows: [['I / you / we / they', '**Do** you work?'], ['he / she / it', '**Does** she work?']] }, { t: 'ex', s: ['Do you work every day?', 'Ти працюєш щодня?'] }, { t: 'ex', s: ['Does she like coffee?', 'Вона любить каву?'] }, { t: 'ex', s: ['Where do you live?', 'Де ти живеш?'] },
          { t: 'tbl', rows: [['так', 'Yes, I **do**. / Yes, she **does**.'], ['ні', 'No, I **don’t**. / No, she **doesn’t**.']] }] },
      },
      be: {
        '+': { s: 'am / is / are', b: [{ t: 'f', s: 'Підмет + **am / is / are** + хто, який, де' }, { t: 'tbl', rows: [['I', '**am**'], ['he / she / it', '**is**'], ['you / we / they', '**are**']] }, { t: 'ex', s: ['I am happy.', 'Я щасливий.'] }, { t: 'ex', s: ['She is a doctor.', 'Вона лікарка.'] }, { t: 'ex', s: ['They are at home.', 'Вони вдома.'] },
          { t: 'warn', s: 'Українською «є» пропускаємо, англійською — ніколи: I **am** happy (не I happy).' }] },
        '-': { s: 'am not / isn’t', b: [{ t: 'f', s: 'Підмет + am / is / are + **not**' }, { t: 'tbl', rows: [['I', '**’m not**'], ['he / she / it', '**isn’t**'], ['you / we / they', '**aren’t**']] }, { t: 'ex', s: ['I am not hungry.', 'Я не голодний.'] }, { t: 'ex', s: ['He isn’t at work.', 'Він не на роботі.'] }, { t: 'ex', s: ['We aren’t ready.', 'Ми не готові.'] }] },
        '?': { s: 'Are you … ?', b: [{ t: 'f', s: '**Am / Is / Are** + підмет + …?' }, { t: 'ex', s: ['Are you busy?', 'Ти зайнятий?'] }, { t: 'ex', s: ['Is he at school?', 'Він у школі?'] }, { t: 'ex', s: ['Where are you?', 'Де ти?'] }, { t: 'tbl', rows: [['так', 'Yes, I **am**. / Yes, he **is**.'], ['ні', 'No, I**’m not**. / No, he **isn’t**.']] },
          { t: 'warn', s: 'Do тут не потрібен: **Are** you happy? (не Do you happy?)' }] },
      },
    },
    future: {
      verb: {
        '+': { s: 'will work', b: [{ t: 'f', s: 'Підмет + **will** + дієслово' }, { t: 'p', s: 'Однаково для всіх осіб. Коротко: I**’ll**, she**’ll**, they**’ll**.' }, { t: 'ex', s: ['I will work tomorrow.', 'Я працюватиму завтра.'] }, { t: 'ex', s: ['She will call you later.', 'Вона подзвонить тобі пізніше.'] }, { t: 'warn', s: 'Після will немає ні to, ні -s: She will **call**.' }] },
        '-': { s: 'won’t work', b: [{ t: 'f', s: 'Підмет + **won’t** + дієслово' }, { t: 'p', s: 'won’t = will not.' }, { t: 'ex', s: ['I won’t work tomorrow.', 'Я не працюватиму завтра.'] }, { t: 'ex', s: ['They won’t come.', 'Вони не прийдуть.'] }] },
        '?': { s: 'Will … work?', b: [{ t: 'f', s: '**Will** + підмет + дієслово?' }, { t: 'ex', s: ['Will you help me?', 'Ти мені допоможеш?'] }, { t: 'ex', s: ['Will she call you?', 'Вона тобі подзвонить?'] }, { t: 'ex', s: ['When will you come?', 'Коли ти прийдеш?'] }, { t: 'tbl', rows: [['так', 'Yes, I **will**.'], ['ні', 'No, I **won’t**.']] }] },
      },
      be: {
        '+': { s: 'will be', b: [{ t: 'f', s: 'Підмет + **will be** + хто, який, де' }, { t: 'ex', s: ['I will be happy.', 'Я буду щасливий.'] }, { t: 'ex', s: ['She will be at home tomorrow.', 'Вона буде вдома завтра.'] }, { t: 'warn', s: 'Не загуби be: I will **be** ready (не I will ready).' }] },
        '-': { s: 'won’t be', b: [{ t: 'f', s: 'Підмет + **won’t be** + …' }, { t: 'ex', s: ['I won’t be late.', 'Я не запізнюся.'] }, { t: 'ex', s: ['They won’t be at home.', 'Їх не буде вдома.'] }] },
        '?': { s: 'Will … be?', b: [{ t: 'f', s: '**Will** + підмет + **be** + …?' }, { t: 'ex', s: ['Will you be at home?', 'Ти будеш удома?'] }, { t: 'ex', s: ['Will she be ready?', 'Вона буде готова?'] }, { t: 'ex', s: ['Where will you be tomorrow?', 'Де ти будеш завтра?'] }, { t: 'tbl', rows: [['так', 'Yes, I **will**.'], ['ні', 'No, I **won’t**.']] }] },
      },
    },
  },
};

const PT_SIMPLE = {
  title: 'Три часи', sub: 'Passado · Presente · Futuro — усе в одному дереві', icon: '🌳', color: '#8B7CFF', root: 'Часи',
  tenses: [
    { id: 'past', name: 'Passado', icon: '⏳', color: '#FF7A8A', sub: 'вчора', lessons: ['pt-perfeito'], eg: { verb: 'falei', be: 'fui · estive' },
      b: [{ t: 'p', s: '**Pretérito Perfeito** — дія сталася і закінчилася.' }, { t: 'tip', s: 'ontem, na semana passada, no ano passado' }] },
    { id: 'present', name: 'Presente', icon: '🔁', color: '#8B7CFF', sub: 'завжди', lessons: ['pt-presente', 'pt-irregular'], eg: { verb: 'falo', be: 'sou · estou' },
      b: [{ t: 'p', s: 'Звички, факти, те, що відбувається **регулярно**.' }, { t: 'tip', s: 'todos os dias, sempre, às vezes, nunca' }] },
    { id: 'future', name: 'Futuro', icon: '🚀', color: '#3DA9FC', sub: 'завтра', lessons: ['pt-futuro'], eg: { verb: 'vou falar', be: 'vou ser · vou estar' },
      b: [{ t: 'p', s: 'Плани й наміри: **ir** + інфінітив.' }, { t: 'tip', s: 'amanhã, na próxima semana, no próximo ano' }] },
  ],
  branches: [
    { id: 'verb', name: 'З дієсловом', icon: '⚙️', d: 'Хтось **щось робить**: falar, comer, abrir. Закінчення показує особу, тому займенник часто пропускають.' },
    { id: 'be', name: 'Без дієслова', icon: '🙂', d: 'Хтось **є кимось, якимось або десь**. Речення тримає **ser** (постійне: хто, який) або **estar** (тимчасове: стан, де зараз).' },
  ],
  leaf: {
    past: {
      verb: {
        '+': { s: 'falei', b: [{ t: 'tbl', rows: [['', 'fal**ar**', 'com**er**', 'abr**ir**'], ['eu', 'fal**ei**', 'com**i**', 'abr**i**'], ['tu', 'fal**aste**', 'com**este**', 'abr**iste**'], ['ele / ela', 'fal**ou**', 'com**eu**', 'abr**iu**'], ['nós', 'fal**ámos**', 'com**emos**', 'abr**imos**'], ['eles', 'fal**aram**', 'com**eram**', 'abr**iram**']] },
          { t: 'ex', s: ['Ontem falei com o médico.', 'Учора я говорив із лікарем.'] }, { t: 'ex', s: ['Ela comeu peixe.', 'Вона з’їла рибу.'] }, { t: 'tip', s: 'Неправильні: ir → fui, fazer → fiz, ter → tive, ver → vi' }] },
        '-': { s: 'não falei', b: [{ t: 'f', s: 'Підмет + **não** + дієслово' }, { t: 'ex', s: ['Não falei com ele.', 'Я з ним не говорив.'] }, { t: 'ex', s: ['Ela não comeu peixe.', 'Вона не їла рибу.'] }, { t: 'tip', s: 'Помічників, як англійське did, немає: просто não перед дієсловом.' }] },
        '?': { s: 'falaste?', b: [{ t: 'f', s: 'Той самий порядок слів + **інтонація вгору**' }, { t: 'ex', s: ['Falaste com ele?', 'Ти з ним говорив?'] }, { t: 'ex', s: ['Ela comeu peixe?', 'Вона їла рибу?'] }, { t: 'ex', s: ['Onde foste ontem?', 'Куди ти ходив учора?'] }] },
      },
      be: {
        '+': { s: 'fui / estive', b: [{ t: 'tbl', rows: [['', '**ser**', '**estar**'], ['eu', 'fui', 'estive'], ['tu', 'foste', 'estiveste'], ['ele / ela', 'foi', 'esteve'], ['nós', 'fomos', 'estivemos'], ['eles', 'foram', 'estiveram']] },
          { t: 'ex', s: ['O jantar foi bom.', 'Вечеря була добра.'] }, { t: 'ex', s: ['Ontem estive em casa.', 'Учора я був удома.'] }, { t: 'warn', s: 'fui — це і «я був» (ser), і «я пішов» (ir). Розрізняємо за змістом.' }] },
        '-': { s: 'não fui', b: [{ t: 'f', s: 'Підмет + **não** + ser / estar у минулому' }, { t: 'ex', s: ['O jantar não foi bom.', 'Вечеря не була добра.'] }, { t: 'ex', s: ['Ontem não estive em casa.', 'Учора мене не було вдома.'] }] },
        '?': { s: 'foi? / esteve?', b: [{ t: 'f', s: 'Той самий порядок слів + **інтонація вгору**' }, { t: 'ex', s: ['O filme foi bom?', 'Фільм був добрий?'] }, { t: 'ex', s: ['Estiveste em Lisboa?', 'Ти був у Лісабоні?'] }, { t: 'ex', s: ['Onde estiveste ontem?', 'Де ти був учора?'] }] },
      },
    },
    present: {
      verb: {
        '+': { s: 'falo', b: [{ t: 'tbl', rows: [['', 'fal**ar**', 'com**er**', 'abr**ir**'], ['eu', 'fal**o**', 'com**o**', 'abr**o**'], ['tu', 'fal**as**', 'com**es**', 'abr**es**'], ['ele / ela', 'fal**a**', 'com**e**', 'abr**e**'], ['nós', 'fal**amos**', 'com**emos**', 'abr**imos**'], ['eles', 'fal**am**', 'com**em**', 'abr**em**']] },
          { t: 'ex', s: ['Falo português todos os dias.', 'Я говорю португальською щодня.'] }, { t: 'ex', s: ['Ela come peixe.', 'Вона їсть рибу.'] }, { t: 'tip', s: 'Неправильні: ter → tenho, ir → vou, fazer → faço, querer → quero' }] },
        '-': { s: 'não falo', b: [{ t: 'f', s: 'Підмет + **não** + дієслово' }, { t: 'ex', s: ['Não falo francês.', 'Я не говорю французькою.'] }, { t: 'ex', s: ['Ela não come carne.', 'Вона не їсть м’яса.'] }] },
        '?': { s: 'falas?', b: [{ t: 'f', s: 'Той самий порядок слів + **інтонація вгору**' }, { t: 'ex', s: ['Falas português?', 'Ти говориш португальською?'] }, { t: 'ex', s: ['Ela come carne?', 'Вона їсть м’ясо?'] }, { t: 'ex', s: ['Onde moras?', 'Де ти живеш?'] }, { t: 'tip', s: 'Коротка відповідь повторює дієслово: — Falas português? — Falo.' }] },
      },
      be: {
        '+': { s: 'sou / estou', b: [{ t: 'tbl', rows: [['', '**ser**', '**estar**'], ['eu', 'sou', 'estou'], ['tu', 'és', 'estás'], ['ele / ela', 'é', 'está'], ['nós', 'somos', 'estamos'], ['eles', 'são', 'estão']] },
          { t: 'ex', s: ['Ela é médica.', 'Вона лікарка.'] }, { t: 'ex', s: ['Estou cansado.', 'Я втомлений.'] }, { t: 'ex', s: ['Estamos em casa.', 'Ми вдома.'] }] },
        '-': { s: 'não sou', b: [{ t: 'f', s: 'Підмет + **não** + ser / estar' }, { t: 'ex', s: ['Não sou médico.', 'Я не лікар.'] }, { t: 'ex', s: ['Ele não está em casa.', 'Його немає вдома.'] }] },
        '?': { s: 'és? / estás?', b: [{ t: 'f', s: 'Той самий порядок слів + **інтонація вгору**' }, { t: 'ex', s: ['És ucraniano?', 'Ти українець?'] }, { t: 'ex', s: ['Estás cansado?', 'Ти втомлений?'] }, { t: 'ex', s: ['Onde estás?', 'Де ти?'] }] },
      },
    },
    future: {
      verb: {
        '+': { s: 'vou falar', b: [{ t: 'f', s: '**ir** + інфінітив' }, { t: 'tbl', rows: [['eu', '**vou** falar'], ['tu', '**vais** falar'], ['ele / ela', '**vai** falar'], ['nós', '**vamos** falar'], ['eles', '**vão** falar']] }, { t: 'ex', s: ['Amanhã vou trabalhar.', 'Завтра я працюватиму.'] }, { t: 'ex', s: ['Ela vai comprar pão.', 'Вона купить хліб.'] }] },
        '-': { s: 'não vou falar', b: [{ t: 'f', s: '**não** + ir + інфінітив' }, { t: 'ex', s: ['Amanhã não vou trabalhar.', 'Завтра я не працюватиму.'] }, { t: 'ex', s: ['Eles não vão comer aqui.', 'Вони не їстимуть тут.'] }] },
        '?': { s: 'vais falar?', b: [{ t: 'f', s: 'Той самий порядок слів + **інтонація вгору**' }, { t: 'ex', s: ['Vais trabalhar amanhã?', 'Ти працюватимеш завтра?'] }, { t: 'ex', s: ['O que vais fazer?', 'Що ти робитимеш?'] }] },
      },
      be: {
        '+': { s: 'vou estar', b: [{ t: 'f', s: '**ir** + **ser / estar**' }, { t: 'ex', s: ['Vai ser fácil.', 'Буде легко.'] }, { t: 'ex', s: ['Amanhã vou estar em casa.', 'Завтра я буду вдома.'] }] },
        '-': { s: 'não vou estar', b: [{ t: 'f', s: '**não** + ir + ser / estar' }, { t: 'ex', s: ['Não vai ser fácil.', 'Легко не буде.'] }, { t: 'ex', s: ['Amanhã não vou estar em casa.', 'Завтра мене не буде вдома.'] }] },
        '?': { s: 'vais estar?', b: [{ t: 'f', s: 'Той самий порядок слів + **інтонація вгору**' }, { t: 'ex', s: ['Vai ser difícil?', 'Буде важко?'] }, { t: 'ex', s: ['Vais estar em casa amanhã?', 'Ти будеш удома завтра?'] }] },
      },
    },
  },
};
