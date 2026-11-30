/* Уроки правил — послідовно, кожен закінчується тестом. Наступний урок відкривається після 70% правильних.
   Блоки: p — текст, f — формула, ex — приклад [англ, укр], tbl — таблиця, tip — підказка, snd — звук [символ, слово, транскрипція, підказка], warn — увага.
   **так** — виділення кольором. */
const LESSONS = [
  {
    id: 'sounds', title: 'Звуки англійської', sub: 'IPA — ключ до правильної вимови', icon: '🔊', color: '#3DD6F5',
    steps: [
      { h: 'Не букви, а звуки', b: [
        { t: 'p', s: 'В англійській одна буква може читатися по-різному, а один звук писатися різними буквами. Тому у словниках поруч зі словом пишуть **транскрипцію** — запис звуків.' },
        { t: 'tbl', rows: [['Одна буква — різні звуки', 'a: cat /kæt/, cake /keɪk/'], ['Один звук — різні букви', '/iː/: see, sea, tree']] },
        { t: 'tip', s: 'Кожен символ = один звук. Читай транскрипцію зліва направо. Натискай 🔊, щоб послухати.' },
      ] },
      { h: 'Довгі й короткі голосні', b: [
        { t: 'p', s: 'Двокрапка **ː** означає довгий звук. Без неї — короткий. Від довжини залежить слово!' },
        { t: 'snd', s: ['iː', 'see', '/siː/', 'довгий і'] }, { t: 'snd', s: ['ɪ', 'sit', '/sɪt/', 'короткий і'] },
        { t: 'snd', s: ['uː', 'too', '/tuː/', 'довгий у'] }, { t: 'snd', s: ['ʊ', 'book', '/bʊk/', 'короткий у'] },
        { t: 'snd', s: ['ɑː', 'car', '/kɑː/', 'довгий а'] }, { t: 'snd', s: ['ʌ', 'cup', '/kʌp/', 'короткий а'] },
        { t: 'snd', s: ['ɔː', 'door', '/dɔː/', 'довгий о'] }, { t: 'snd', s: ['ɒ', 'dog', '/dɒɡ/', 'короткий о'] },
        { t: 'snd', s: ['ɜː', 'turn', '/tɜːn/', 'ьо, як у «берн»'] }, { t: 'snd', s: ['ə', 'sofa', '/ˈsəʊfə/', 'шва — нейтральний, ненаголошений'] },
        { t: 'snd', s: ['e', 'bed', '/bed/', 'е, як у «бет»'] }, { t: 'snd', s: ['æ', 'cat', '/kæt/', 'між а та е'] },
      ] },
      { h: 'Дифтонги', b: [
        { t: 'p', s: '**Дифтонг** — два голосні звуки, злиті в одному складі: перший сильніший, другий легкий.' },
        { t: 'snd', s: ['eɪ', 'day', '/deɪ/', 'ей'] }, { t: 'snd', s: ['aɪ', 'my', '/maɪ/', 'ай'] }, { t: 'snd', s: ['ɔɪ', 'boy', '/bɔɪ/', 'ой'] },
        { t: 'snd', s: ['əʊ', 'go', '/ɡəʊ/', 'оу'] }, { t: 'snd', s: ['aʊ', 'now', '/naʊ/', 'ау'] }, { t: 'snd', s: ['ɪə', 'ear', '/ɪə/', 'іе'] },
        { t: 'snd', s: ['eə', 'air', '/eə/', 'еа'] }, { t: 'snd', s: ['ʊə', 'tour', '/tʊə/', 'уе'] },
      ] },
      { h: 'Приголосні, яких немає в українській', b: [
        { t: 'snd', s: ['θ', 'think', '/θɪŋk/', 'без голосу, язик між зубами'] },
        { t: 'snd', s: ['ð', 'this', '/ðɪs/', 'з голосом, язик між зубами'] },
        { t: 'snd', s: ['ŋ', 'sing', '/sɪŋ/', 'н «у ніс», без г у кінці'] },
        { t: 'snd', s: ['w', 'water', '/ˈwɔːtə/', 'губи трубочкою — не українське в'] },
        { t: 'snd', s: ['h', 'hat', '/hæt/', 'легкий видих, не «г» і не «х»'] },
        { t: 'snd', s: ['ʒ', 'vision', '/ˈvɪʒən/', 'м’яке ж'] },
        { t: 'tip', s: 'Інші приголосні (p, b, t, d, k, g, m, n, f, v, s, z, ʃ — ш, tʃ — ч, dʒ — дж, l, r, j — й) схожі на українські.' },
      ] },
      { h: 'Наголос і позначки', b: [
        { t: 'tbl', rows: [['/…/', 'транскрипція слова'], ['ˈ', 'головний наголос — перед складом'], ['ˌ', 'другорядний наголос'], ['ː', 'довгий звук'], ['(…)', 'звук, який можна не вимовляти']] },
        { t: 'p', s: 'Приклад: **education** /ˌedʒuˈkeɪʃən/ — е-дж-у-**КЕЙ**-шен.' },
        { t: 'p', s: 'Наголос може змінювати слово: **record** /ˈrekɔːd/ — запис (іменник), /rɪˈkɔːd/ — записувати (дієслово).' },
      ] },
    ],
    quiz: [
      { q: 'Що означає двокрапка ː у транскрипції /siː/?', o: ['Довгий звук', 'Наголос', 'Короткий звук', 'Паузу'], a: 0 },
      { q: 'У якому слові короткий звук /ɪ/?', o: ['sit', 'see', 'sea', 'tree'], a: 0 },
      { q: 'Звук /θ/ у слові think вимовляється…', o: ['язик між зубами, без голосу', 'як українське «т»', 'як «ф»', 'як «с»'], a: 0 },
      { q: 'Дифтонг /aɪ/ звучить як…', o: ['ай', 'ей', 'ой', 'ау'], a: 0 },
      { q: 'Де ставиться знак наголосу ˈ ?', o: ['Перед наголошеним складом', 'Після наголошеного складу', 'В кінці слова', 'Над голосною'], a: 0 },
      { q: 'Який звук у слові dog /dɒɡ/?', o: ['короткий о', 'довгий о', 'оу', 'а'], a: 0 },
    ],
  },
  {
    id: 'tobe', title: 'Дієслово to be', sub: 'am / is / are — бути', icon: '👮', color: '#FFC857',
    steps: [
      { h: 'Комісар to be', b: [
        { t: 'p', s: '**To be** — «бути». В українській ми часто його пропускаємо («Я лікар»), а в англійській — ніколи: **I am a doctor**.' },
        { t: 'tbl', rows: [['I', '**am**', 'я є / я —'], ['He / She / It', '**is**', 'він, вона, воно —'], ['You / We / They', '**are**', 'ти, ми, вони —']] },
        { t: 'tip', s: 'To be описує: хто ти, який ти, де ти, твій стан, професію, національність.' },
      ] },
      { h: 'Приклади', b: [
        { t: 'ex', s: ['I am tired.', 'Я втомлений.'] }, { t: 'ex', s: ['She is a teacher.', 'Вона вчителька.'] },
        { t: 'ex', s: ['We are at home.', 'Ми вдома.'] }, { t: 'ex', s: ['It is cold today.', 'Сьогодні холодно.'] },
      ] },
      { h: 'Питання і заперечення', b: [
        { t: 'f', s: 'Питання: **Am / Is / Are** + підмет + …?' },
        { t: 'ex', s: ['Are you busy?', 'Ти зайнятий?'] }, { t: 'ex', s: ['Is he at school?', 'Він у школі?'] },
        { t: 'f', s: 'Заперечення: підмет + am / is / are + **not**' },
        { t: 'ex', s: ['I am not hungry.', 'Я не голодний.'] }, { t: 'ex', s: ['They are not here.', 'Їх тут немає.'] },
      ] },
      { h: 'Скорочення', b: [
        { t: 'tbl', rows: [['I am', 'I’m'], ['you are', 'you’re'], ['he is', 'he’s'], ['she is', 'she’s'], ['it is', 'it’s'], ['we are', 'we’re'], ['they are', 'they’re'], ['is not', 'isn’t'], ['are not', 'aren’t']] },
        { t: 'tip', s: 'Скорочення роблять мову природнішою. Але am not не скорочується до «amn’t» — кажемо I’m not.' },
      ] },
    ],
    quiz: [
      { q: 'She ___ a doctor.', o: ['is', 'am', 'are', 'be'], a: 0 },
      { q: 'They ___ at home.', o: ['are', 'is', 'am', 'be'], a: 0 },
      { q: 'I ___ tired.', o: ['am', 'is', 'are', 'be'], a: 0 },
      { q: 'Як правильно поставити питання?', o: ['Are you busy?', 'You are busy?', 'Do you busy?', 'Is you busy?'], a: 0 },
      { q: 'Скорочення від they are:', o: ['they’re', 'their', 'there', 'they’s'], a: 0 },
      { q: 'Заперечення: He ___ at school.', o: ['isn’t', 'aren’t', 'don’t', 'not is'], a: 0 },
    ],
  },
  {
    id: 'present', title: 'Present Simple', sub: 'Щодня, завжди, постійно', icon: '🔁', color: '#8B7CFF', tense: 'present',
    steps: [
      { h: 'Коли вживаємо', b: [
        { t: 'p', s: 'Present Simple — про те, що відбувається **регулярно**, завжди або є фактом: звички, розклад, правда про світ.' },
        { t: 'ex', s: ['I go to the gym every day.', 'Я ходжу в спортзал щодня.'] }, { t: 'ex', s: ['Water boils at 100 degrees.', 'Вода кипить при 100 градусах.'] },
        { t: 'tip', s: 'Слова-підказки: every day, usually, often, always, sometimes, never, on Mondays.' },
      ] },
      { h: 'Ствердження: he, she, it — свистить!', b: [
        { t: 'f', s: 'Підмет + дієслово (для **he / she / it** + **-s / -es**)' },
        { t: 'tbl', rows: [['I / you / we / they', 'like'], ['he / she / it', 'like**s**']] },
        { t: 'tbl', rows: [['Більшість', 'play → plays'], ['-s, -sh, -ch, -x, -o', 'watch → watches, go → goes'], ['приголосний + y', 'study → studies'], ['have', 'has']] },
      ] },
      { h: 'Питання: президент дує?', b: [
        { t: 'f', s: '**Do / Does** + підмет + дієслово (без -s)?' },
        { t: 'tbl', rows: [['Do', 'I, you, we, they'], ['Does', 'he, she, it']] },
        { t: 'ex', s: ['Does he play football?', 'Він грає у футбол?'] }, { t: 'ex', s: ['Do they live in Kyiv?', 'Вони живуть у Києві?'] },
        { t: 'warn', s: 'Якщо є does — у дієслова -s вже немає: Does she **like**? (не likes)' },
      ] },
      { h: 'Заперечення', b: [
        { t: 'f', s: 'Підмет + **don’t / doesn’t** + дієслово (без -s)' },
        { t: 'ex', s: ['I don’t know.', 'Я не знаю.'] }, { t: 'ex', s: ['She doesn’t like coffee.', 'Вона не любить каву.'] },
        { t: 'ex', s: ['It doesn’t rain.', 'Дощ не йде.'] },
      ] },
      { h: 'Між двома дієсловами — to', b: [
        { t: 'p', s: 'Коли поспіль два дієслова, перед другим ставимо **to**, а саме дієслово — у початковій формі.' },
        { t: 'ex', s: ['I want to learn English.', 'Я хочу вивчати англійську.'] }, { t: 'ex', s: ['She likes to read books.', 'Вона любить читати книжки.'] },
      ] },
    ],
    quiz: [
      { q: 'She ___ coffee every morning.', o: ['drinks', 'drink', 'drinking', 'is drink'], a: 0 },
      { q: 'He ___ TV in the evening.', o: ['watches', 'watchs', 'watch', 'watching'], a: 0 },
      { q: '___ they live in Kyiv?', o: ['Do', 'Does', 'Are', 'Is'], a: 0 },
      { q: 'Яке питання правильне?', o: ['Does she like tea?', 'Does she likes tea?', 'Do she like tea?', 'She likes tea?'], a: 0 },
      { q: 'I ___ know the answer.', o: ['don’t', 'doesn’t', 'not', 'am not'], a: 0 },
      { q: 'My brother ___ (study) at university.', o: ['studies', 'studys', 'study', 'studyes'], a: 0 },
      { q: 'I want ___ English.', o: ['to learn', 'learn', 'learning to', 'learns'], a: 0 },
    ],
  },
  {
    id: 'thereis', title: 'There is / There are', sub: 'Є, знаходиться, існує', icon: '🏠', color: '#3DDC97',
    steps: [
      { h: 'Коли кажемо', b: [
        { t: 'p', s: 'There is / There are — коли говоримо, що щось **є** або **знаходиться** в певному місці. Перекладаємо зазвичай з кінця: «На столі є рослина».' },
        { t: 'f', s: '**There is** + a / an + іменник (однина)' }, { t: 'ex', s: ['There is a plant on the table.', 'На столі є рослина.'] },
        { t: 'f', s: '**There are** + іменник (множина)' }, { t: 'ex', s: ['There are books on the shelf.', 'На полиці є книжки.'] },
      ] },
      { h: 'a чи an', b: [
        { t: 'tbl', rows: [['a', 'перед приголосним звуком: a cat, a book'], ['an', 'перед голосним звуком: an apple, an egg']] },
        { t: 'warn', s: 'У множині a / an не ставимо: There are cats (не «a cats»).' },
      ] },
      { h: 'Заперечення і питання', b: [
        { t: 'f', s: 'There **isn’t** a… / There **aren’t** any…' },
        { t: 'ex', s: ['There isn’t a vase here.', 'Тут немає вази.'] }, { t: 'ex', s: ['There aren’t any chairs in the room.', 'У кімнаті немає стільців.'] },
        { t: 'f', s: '**Is there** a…? / **Are there** any…?' },
        { t: 'ex', s: ['Is there a bank near here?', 'Тут поблизу є банк?'] },
        { t: 'tbl', rows: [['Is there…?', 'Yes, there is. / No, there isn’t.'], ['Are there…?', 'Yes, there are. / No, there aren’t.']] },
      ] },
      { h: 'Особливості', b: [
        { t: 'p', s: 'З незлічуваними (water, milk, time, money) — **there is**, у питаннях і запереченнях часто **much / any**.' },
        { t: 'ex', s: ['There isn’t much time.', 'Немає багато часу.'] }, { t: 'ex', s: ['Is there any milk?', 'Є молоко?'] },
        { t: 'p', s: 'people, children, police — це множина, тому **there are**.' }, { t: 'ex', s: ['There are many people here.', 'Тут багато людей.'] },
      ] },
    ],
    quiz: [
      { q: '___ a cat in the garden.', o: ['There is', 'There are', 'It is', 'Is there'], a: 0 },
      { q: '___ trees in the park.', o: ['There are', 'There is', 'They are', 'Are there'], a: 0 },
      { q: 'There is ___ apple in the fridge.', o: ['an', 'a', 'some', '—'], a: 0 },
      { q: 'Яке речення правильне?', o: ['There are many people here.', 'There is many people here.', 'There are many peoples here.', 'There is many peoples here.'], a: 0 },
      { q: '— Is there a bank near here? — Yes, ___.', o: ['there is', 'there are', 'it is', 'is there'], a: 0 },
      { q: 'There ___ any milk.', o: ['isn’t', 'aren’t', 'don’t', 'not'], a: 0 },
    ],
  },
  {
    id: 'past', title: 'Past Simple', sub: 'Минуле, яке закінчилося', icon: '⏳', color: '#FF7A8A', tense: 'past',
    steps: [
      { h: 'Коли вживаємо', b: [
        { t: 'p', s: 'Дія сталася і **закінчилася** в минулому, без зв’язку з теперішнім. Часто з конкретним часом.' },
        { t: 'tip', s: 'Слова-підказки: yesterday, last week, two days ago, in 2010, when I was a child.' },
        { t: 'ex', s: ['I visited my grandma yesterday.', 'Я відвідав бабусю вчора.'] }, { t: 'ex', s: ['I woke up, had breakfast and went to school.', 'Я прокинувся, поснідав і пішов до школи.'] },
      ] },
      { h: 'Ствердження: друга форма', b: [
        { t: 'f', s: 'Підмет + дієслово у 2-й формі (V2)' },
        { t: 'tbl', rows: [['Правильні: + ed', 'play → played, work → worked, study → studied, stop → stopped'], ['Неправильні: своя форма', 'go → went, see → saw, take → took, eat → ate']] },
        { t: 'tip', s: 'Неправильні дієслова треба запам’ятати — у практиці «Слово через часи» вони трапляються постійно.' },
      ] },
      { h: 'Питання і заперечення: DID', b: [
        { t: 'f', s: 'Питання: **Did** + підмет + дієслово (початкова форма)?' },
        { t: 'ex', s: ['Did you watch the movie?', 'Ти дивився фільм?'] },
        { t: 'f', s: 'Заперечення: підмет + **didn’t** + дієслово (початкова форма)' },
        { t: 'ex', s: ['She didn’t call you.', 'Вона тобі не дзвонила.'] },
        { t: 'warn', s: 'Після did — завжди початкова форма: Did you **go**? (не went), I didn’t **see** (не saw).' },
      ] },
      { h: 'To be в минулому', b: [
        { t: 'tbl', rows: [['I / he / she / it', '**was**'], ['you / we / they', '**were**']] },
        { t: 'ex', s: ['I was tired.', 'Я був втомлений.'] }, { t: 'ex', s: ['Were they at the party?', 'Вони були на вечірці?'] },
        { t: 'ex', s: ['He wasn’t at school.', 'Його не було в школі.'] },
      ] },
    ],
    quiz: [
      { q: 'I ___ football yesterday.', o: ['played', 'play', 'plaied', 'did play'], a: 0 },
      { q: 'She ___ to Paris last year.', o: ['went', 'goed', 'go', 'gone'], a: 0 },
      { q: 'Яке питання правильне?', o: ['Did you see the film?', 'Did you saw the film?', 'Do you saw the film?', 'You did see the film?'], a: 0 },
      { q: 'He ___ like the book.', o: ['didn’t', 'doesn’t', 'wasn’t', 'not'], a: 0 },
      { q: 'They ___ at home last night.', o: ['were', 'was', 'are', 'did'], a: 0 },
      { q: 'Друга форма study:', o: ['studied', 'studyed', 'studed', 'studies'], a: 0 },
      { q: 'I ___ tired after work.', o: ['was', 'were', 'did', 'am'], a: 0 },
    ],
  },
  {
    id: 'future', title: 'Future Simple', sub: 'Про майбутнє — просто', icon: '🚀', color: '#3DA9FC', tense: 'future',
    steps: [
      { h: 'Коли вживаємо', b: [
        { t: 'tbl', rows: [['Рішення в момент розмови', 'It’s cold. — I will close the window.'], ['Обіцянки, пропозиції', 'I promise I will help you.'], ['Прогнози, думки', 'I think it will rain.']] },
        { t: 'tip', s: 'Слова-підказки: tomorrow, next week, next year, soon, I think…' },
      ] },
      { h: 'Ствердження: will', b: [
        { t: 'f', s: 'Підмет + **will** + дієслово (без to)' },
        { t: 'ex', s: ['I will go to the gym.', 'Я піду в спортзал.'] }, { t: 'ex', s: ['She will call you later.', 'Вона подзвонить тобі пізніше.'] },
        { t: 'tbl', rows: [['I will', 'I’ll'], ['you will', 'you’ll'], ['he will', 'he’ll'], ['they will', 'they’ll']] },
      ] },
      { h: 'Питання і заперечення', b: [
        { t: 'f', s: 'Питання: **Will** + підмет + дієслово?' }, { t: 'ex', s: ['Will you help me?', 'Ти мені допоможеш?'] },
        { t: 'f', s: 'Заперечення: підмет + **won’t** (will not) + дієслово' }, { t: 'ex', s: ['They won’t travel next month.', 'Вони не подорожуватимуть наступного місяця.'] },
        { t: 'tbl', rows: [['Will you…?', 'Yes, I will. / No, I won’t.']] },
      ] },
      { h: 'To be в майбутньому', b: [
        { t: 'f', s: 'Для всіх: **will be**' },
        { t: 'ex', s: ['I will be a doctor.', 'Я буду лікарем.'] }, { t: 'ex', s: ['Will she be there?', 'Вона там буде?'] },
        { t: 'ex', s: ['I won’t be late.', 'Я не запізнюся.'] },
      ] },
    ],
    quiz: [
      { q: 'I ___ help you tomorrow.', o: ['will', 'am', 'do', 'did'], a: 0 },
      { q: 'Яке речення правильне?', o: ['She will call you.', 'She will calls you.', 'She will to call you.', 'She wills call you.'], a: 0 },
      { q: 'Заперечення: They ___ travel next month.', o: ['won’t', 'don’t', 'didn’t', 'aren’t'], a: 0 },
      { q: '___ you come tomorrow?', o: ['Will', 'Do', 'Did', 'Are'], a: 0 },
      { q: 'To be в майбутньому: I ___ ready.', o: ['will be', 'will', 'am be', 'will am'], a: 0 },
      { q: '— Will you help me? — Yes, I ___.', o: ['will', 'do', 'am', 'help'], a: 0 },
    ],
  },
  {
    id: 'compare', title: 'Ступені порівняння', sub: 'Порівнюємо грамотно', icon: '🏆', color: '#B6F36B',
    steps: [
      { h: 'Три ступені', b: [
        { t: 'tbl', rows: [['Positive', 'одна річ', 'He is **tall**.'], ['Comparative', 'двоє', 'He is **taller** than me.'], ['Superlative', 'троє і більше', 'He is **the tallest** in the class.']] },
      ] },
      { h: 'Як утворюємо', b: [
        { t: 'tbl', rows: [['1 склад', 'tall → taller → the tallest'], ['на -e', 'nice → nicer → the nicest'], ['приголосний + y', 'happy → happier → the happiest'], ['коротка голосна + приголосний', 'big → bigger → the biggest'], ['довгі (2+ склади)', 'beautiful → more beautiful → the most beautiful']] },
      ] },
      { h: 'Винятки — запам’ятай', b: [
        { t: 'tbl', rows: [['good', 'better', 'the best'], ['bad', 'worse', 'the worst'], ['little', 'less', 'the least'], ['many / much', 'more', 'the most'], ['far', 'farther / further', 'the farthest'], ['old', 'older / elder', 'the oldest / eldest']] },
        { t: 'tip', s: 'elder / eldest — про членів родини: my elder brother.' },
      ] },
      { h: 'Правила вживання', b: [
        { t: 'f', s: 'Comparative + **than** (ніж)' }, { t: 'ex', s: ['She is smarter than her brother.', 'Вона розумніша за брата.'] },
        { t: 'f', s: '**the** + superlative' }, { t: 'ex', s: ['He is the smartest student in the class.', 'Він найрозумніший учень у класі.'] },
        { t: 'warn', s: 'Superlative — завжди з the: She is **the** smartest girl.' },
      ] },
    ],
    quiz: [
      { q: 'He is ___ than me.', o: ['taller', 'more tall', 'tallest', 'the taller'], a: 0 },
      { q: 'This is ___ book I’ve ever read.', o: ['the most interesting', 'the interestingest', 'more interesting', 'most interesting'], a: 0 },
      { q: 'good → better → ___', o: ['the best', 'the goodest', 'the better', 'the most good'], a: 0 },
      { q: 'big → ___', o: ['bigger', 'biger', 'more big', 'bigest'], a: 0 },
      { q: 'happy → ___', o: ['happier', 'happyer', 'more happy', 'happiest'], a: 0 },
      { q: 'Яке речення правильне?', o: ['She is the smartest girl.', 'She is smartest girl.', 'She is the most smart girl.', 'She is more smart girl.'], a: 0 },
    ],
  },
];
