/* Португальська (Португалія) — уроки A1. Формат блоків такий самий, як в англійських уроках. */
const PT_LESSONS = [
  {
    id: 'pt-sounds', title: 'Вимова', sub: 'Як читати португальські слова', icon: '🔊', color: '#3DD6F5',
    steps: [
      { h: 'Головне про вимову в Португалії', b: [
        { t: 'p', s: 'Європейська португальська «ковтає» ненаголошені голосні: **telefone** звучить як «тлефон», **pequeno** — «пкену». Наголошений склад звучить чітко, решта — коротко.' },
        { t: 'tip', s: 'Якщо слово закінчується на **-e**, цей звук майже не чути: noite — «нойт», sete — «сет».' },
        { t: 'snd', s: ['ɨ', 'pequeno', '/pɨˈkenu/', 'ненаголошене e — майже зникає'] },
        { t: 'snd', s: ['u', 'obrigado', '/obɾiˈɣadu/', 'ненаголошене o в кінці — як «у»'] },
      ] },
      { h: 'Носові звуки', b: [
        { t: 'p', s: 'Тильда **~** і літери **m / n** після голосної роблять звук носовим — повітря йде через ніс.' },
        { t: 'snd', s: ['ɐ̃w̃', 'não', '/nɐ̃w̃/', '«наун» у ніс'] },
        { t: 'snd', s: ['ɐ̃', 'irmã', '/iɾˈmɐ̃/', '«ан» у ніс'] },
        { t: 'snd', s: ['õj̃', 'limões', '/liˈmõj̃ʃ/', '«ойнш» у ніс'] },
        { t: 'snd', s: ['ĩ', 'sim', '/sĩ/', '«і» у ніс, без чіткого «м»'] },
      ] },
      { h: 'Літери, що читаються інакше', b: [
        { t: 'tbl', rows: [['s (у кінці, перед приголосним)', 'ш: dois — «дойш», escola — «ешкола»'], ['s між голосними', 'з: casa — «каза»'], ['ch', 'ш: chá — «ша»'], ['lh', 'ль: filho — «фільу»'], ['nh', 'нь: vinho — «віньу»'], ['j, g перед e/i', 'ж: hoje — «ож», gente — «жент»'], ['ç', 'с: maçã — «масан»'], ['h на початку', 'не читається: hora — «ора»'], ['r на початку, rr', 'гаркаве «р» у горлі: rua, carro']] },
      ] },
      { h: 'Наголос', b: [
        { t: 'p', s: 'Знак **´** або **^** показує наголос: café — ка-**ФЕ**, você — во-**СЕ**. Без знака наголос зазвичай на передостанньому складі: ca-**SA**... тобто **КА**-за.' },
        { t: 'snd', s: ['ˈ', 'café', '/kɐˈfɛ/', 'наголос на останньому складі'] },
        { t: 'snd', s: ['ˈ', 'música', '/ˈmuzikɐ/', 'наголос на першому складі'] },
      ] },
    ],
    quiz: [
      { q: 'Як читається s у слові dois?', o: ['ш', 'с', 'з', 'не читається'], a: 0 },
      { q: 'Як читається ch у слові chá?', o: ['ш', 'ч', 'х', 'к'], a: 0 },
      { q: 'Що робить тильда в слові não?', o: ['Робить звук носовим', 'Показує довгий звук', 'Нічого', 'Робить звук глухим'], a: 0 },
      { q: 'Як читається lh у слові filho?', o: ['ль', 'лх', 'л', 'х'], a: 0 },
      { q: 'Літера h на початку слова hora…', o: ['не читається', 'читається як «г»', 'читається як «х»', 'читається як «ш»'], a: 0 },
      { q: 'Як звучить кінцеве -e у слові noite?', o: ['майже не чути', 'чітке «е»', '«і»', '«а»'], a: 0 },
    ],
  },
  {
    id: 'pt-articles', title: 'Рід і артиклі', sub: 'o, a, um, uma', icon: '🧩', color: '#FFC857',
    steps: [
      { h: 'Кожен іменник має рід', b: [
        { t: 'p', s: 'У португальській два роди: **чоловічий** (артикль **o**) і **жіночий** (артикль **a**). Тому слова вчимо разом з артиклем: **o** livro, **a** casa.' },
        { t: 'tip', s: 'Зазвичай: на -o — чоловічий (o carro), на -a — жіночий (a mesa). Але є винятки: o dia, o mapa, a mão.' },
      ] },
      { h: 'Означені та неозначені артиклі', b: [
        { t: 'tbl', rows: [['', 'чоловічий', 'жіночий'], ['означений (той самий)', 'o / os', 'a / as'], ['неозначений (якийсь)', 'um / uns', 'uma / umas']] },
        { t: 'ex', s: ['Tenho um carro. O carro é novo.', 'У мене є машина. Машина нова.'] },
      ] },
      { h: 'Множина', b: [
        { t: 'tbl', rows: [['на голосну', '+s: a casa → as casas'], ['на -r, -z, -s', '+es: a flor → as flores'], ['на -l', '-l → -is: o hotel → os hotéis'], ['на -m', '-m → -ns: o homem → os homens'], ['на -ão', 'частіше -ões: a estação → as estações']] },
      ] },
      { h: 'Артикль зливається з прийменником', b: [
        { t: 'tbl', rows: [['de + o', 'do: o livro do pai'], ['em + a', 'na: na casa'], ['a + o', 'ao: vou ao cinema'], ['por + o', 'pelo: pelo parque']] },
        { t: 'ex', s: ['Moro no Porto.', 'Я живу в Порту.'] },
      ] },
    ],
    quiz: [
      { q: 'Який артикль у слова casa?', o: ['a', 'o', 'um', 'os'], a: 0 },
      { q: 'Множина: o livro →', o: ['os livros', 'as livros', 'os livroes', 'o livros'], a: 0 },
      { q: 'Неозначений артикль жіночого роду:', o: ['uma', 'um', 'a', 'o'], a: 0 },
      { q: 'em + o =', o: ['no', 'na', 'do', 'ao'], a: 0 },
      { q: 'Множина: a flor →', o: ['as flores', 'as flors', 'os flores', 'as floris'], a: 0 },
      { q: 'Vou ___ cinema.', o: ['ao', 'à', 'no', 'do'], a: 0 },
    ],
  },
  {
    id: 'pt-ser', title: 'Займенники і ser', sub: 'Хто я і який я', icon: '🪨', color: '#8B7CFF',
    steps: [
      { h: 'Особові займенники', b: [
        { t: 'tbl', rows: [['eu', 'я'], ['tu', 'ти (друзям)'], ['você / o senhor', 'ви (ввічливо)'], ['ele / ela', 'він / вона'], ['nós', 'ми'], ['vocês', 'ви (кілька людей)'], ['eles / elas', 'вони']] },
        { t: 'tip', s: 'Você і o senhor вимагають форми як для «він»: Você **é**…' },
      ] },
      { h: 'Ser — бути (постійно)', b: [
        { t: 'p', s: '**Ser** — для того, що не змінюється: хто ти, звідки, яка професія, яка постійна якість.' },
        { t: 'tbl', rows: [['eu', '**sou**'], ['tu', '**és**'], ['ele / ela / você', '**é**'], ['nós', '**somos**'], ['eles / elas / vocês', '**são**']] },
        { t: 'ex', s: ['Eu sou ucraniano.', 'Я українець.'] }, { t: 'ex', s: ['Ela é professora.', 'Вона вчителька.'] },
      ] },
      { h: 'Заперечення і питання', b: [
        { t: 'f', s: 'Заперечення: **não** перед дієсловом' }, { t: 'ex', s: ['Não sou português.', 'Я не португалець.'] },
        { t: 'f', s: 'Питання: той самий порядок слів, лише інтонація вгору' }, { t: 'ex', s: ['Tu és ucraniano?', 'Ти українець?'] },
        { t: 'tip', s: 'Займенник часто пропускають, бо форма дієслова вже показує особу: Sou de Kyiv. — Я з Києва.' },
      ] },
    ],
    quiz: [
      { q: 'Eu ___ ucraniano.', o: ['sou', 'é', 'são', 'és'], a: 0 },
      { q: 'Nós ___ amigos.', o: ['somos', 'são', 'sou', 'é'], a: 0 },
      { q: 'Ela ___ médica.', o: ['é', 'és', 'sou', 'são'], a: 0 },
      { q: 'Як поставити питання «Ти португалець?»', o: ['Tu és português?', 'És tu português?', 'Do tu és português?', 'Tu é português?'], a: 0 },
      { q: 'Заперечення: Eu ___ sou médico.', o: ['não', 'nunca', 'sem', 'nem'], a: 0 },
      { q: 'Ввічливе «ви» до чоловіка:', o: ['o senhor', 'tu', 'eles', 'nós'], a: 0 },
    ],
  },
  {
    id: 'pt-estar', title: 'Estar і há', sub: 'Стан зараз і «є»', icon: '🌡', color: '#3DDC97',
    steps: [
      { h: 'Estar — бути (зараз)', b: [
        { t: 'p', s: '**Estar** — для тимчасового: самопочуття, настрій, де ти зараз.' },
        { t: 'tbl', rows: [['eu', '**estou**'], ['tu', '**estás**'], ['ele / ela / você', '**está**'], ['nós', '**estamos**'], ['eles / vocês', '**estão**']] },
        { t: 'ex', s: ['Estou cansado.', 'Я втомлений.'] }, { t: 'ex', s: ['Onde estás?', 'Де ти?'] },
      ] },
      { h: 'Ser чи estar?', b: [
        { t: 'tbl', rows: [['ser — назавжди', 'Ela é alta. (вона висока)'], ['estar — зараз', 'Ela está cansada. (вона втомлена)'], ['ser — хто, звідки', 'Sou da Ucrânia.'], ['estar — де зараз', 'Estou em Lisboa.']] },
      ] },
      { h: 'Estar a + дієслово — «саме зараз»', b: [
        { t: 'p', s: 'У Португалії дія, що триває зараз: **estar a** + інфінітив.' },
        { t: 'ex', s: ['Estou a trabalhar.', 'Я зараз працюю.'] }, { t: 'ex', s: ['Ela está a comer.', 'Вона зараз їсть.'] },
      ] },
      { h: 'Há — «є», «існує»', b: [
        { t: 'p', s: '**Há** (від haver) — як there is / there are. Одна форма для однини і множини.' },
        { t: 'ex', s: ['Há um café aqui perto?', 'Тут поблизу є кафе?'] }, { t: 'ex', s: ['Não há pão.', 'Немає хліба.'] },
      ] },
    ],
    quiz: [
      { q: 'Eu ___ cansado.', o: ['estou', 'sou', 'está', 'há'], a: 0 },
      { q: 'Ela ___ alta (завжди).', o: ['é', 'está', 'estou', 'há'], a: 0 },
      { q: 'Onde ___ tu?', o: ['estás', 'és', 'está', 'estou'], a: 0 },
      { q: '«Я зараз працюю» по-португальськи:', o: ['Estou a trabalhar.', 'Sou a trabalhar.', 'Estou trabalhar.', 'Trabalho agora estou.'], a: 0 },
      { q: '___ um supermercado aqui perto?', o: ['Há', 'É', 'Está', 'Tem é'], a: 0 },
      { q: 'Sou ___ Ucrânia.', o: ['da', 'na', 'à', 'em'], a: 0 },
    ],
  },
  {
    id: 'pt-presente', title: 'Presente', sub: 'Правильні дієслова: -ar, -er, -ir', icon: '🔁', color: '#FF8FB1',
    steps: [
      { h: 'Три групи дієслів', b: [
        { t: 'p', s: 'Дієслова закінчуються на **-ar**, **-er** або **-ir**. Відкидаємо закінчення і додаємо нове під особу.' },
        { t: 'tbl', rows: [['', 'falar', 'comer', 'partir'], ['eu', 'fal**o**', 'com**o**', 'part**o**'], ['tu', 'fal**as**', 'com**es**', 'part**es**'], ['ele / ela', 'fal**a**', 'com**e**', 'part**e**'], ['nós', 'fal**amos**', 'com**emos**', 'part**imos**'], ['eles', 'fal**am**', 'com**em**', 'part**em**']] },
      ] },
      { h: 'Приклади', b: [
        { t: 'ex', s: ['Eu falo português.', 'Я говорю португальською.'] }, { t: 'ex', s: ['Tu moras em Lisboa?', 'Ти живеш у Лісабоні?'] },
        { t: 'ex', s: ['Nós comemos peixe.', 'Ми їмо рибу.'] }, { t: 'ex', s: ['Eles não trabalham hoje.', 'Вони сьогодні не працюють.'] },
      ] },
      { h: 'Gostar de — подобатися', b: [
        { t: 'p', s: 'Після **gostar** завжди **de**: gosto **de** música, gosto **do** mar (de + o).' },
        { t: 'ex', s: ['Gosto de café.', 'Я люблю каву.'] }, { t: 'ex', s: ['Ela gosta do Porto.', 'Їй подобається Порту.'] },
      ] },
    ],
    quiz: [
      { q: 'Eu ___ (falar) português.', o: ['falo', 'fala', 'falas', 'falar'], a: 0 },
      { q: 'Nós ___ (comer) peixe.', o: ['comemos', 'comimos', 'comem', 'como'], a: 0 },
      { q: 'Eles ___ (trabalhar) aqui.', o: ['trabalham', 'trabalhamos', 'trabalha', 'trabalhas'], a: 0 },
      { q: 'Tu ___ (morar) em Lisboa?', o: ['moras', 'mora', 'moro', 'moram'], a: 0 },
      { q: 'Gosto ___ música.', o: ['de', 'a', 'em', '—'], a: 0 },
      { q: 'Nós ___ (partir) amanhã.', o: ['partimos', 'partemos', 'partem', 'partamos'], a: 0 },
    ],
  },
  {
    id: 'pt-irregular', title: 'Неправильні дієслова', sub: 'ter, ir, fazer, querer, poder', icon: '⚡', color: '#FF7A8A',
    steps: [
      { h: 'Ter і ir', b: [
        { t: 'tbl', rows: [['', 'ter (мати)', 'ir (іти)'], ['eu', 'tenho', 'vou'], ['tu', 'tens', 'vais'], ['ele / ela', 'tem', 'vai'], ['nós', 'temos', 'vamos'], ['eles', 'têm', 'vão']] },
        { t: 'ex', s: ['Tenho dois irmãos.', 'У мене двоє братів.'] }, { t: 'ex', s: ['Vou ao supermercado.', 'Я йду в супермаркет.'] },
      ] },
      { h: 'Fazer, querer, poder', b: [
        { t: 'tbl', rows: [['', 'fazer', 'querer', 'poder'], ['eu', 'faço', 'quero', 'posso'], ['tu', 'fazes', 'queres', 'podes'], ['ele / ela', 'faz', 'quer', 'pode'], ['nós', 'fazemos', 'queremos', 'podemos'], ['eles', 'fazem', 'querem', 'podem']] },
        { t: 'ex', s: ['Quero um café, por favor.', 'Мені каву, будь ласка.'] }, { t: 'ex', s: ['Posso pagar com cartão?', 'Можна оплатити карткою?'] },
      ] },
      { h: 'Ще кілька щоденних', b: [
        { t: 'tbl', rows: [['ver', 'vejo, vês, vê, vemos, veem'], ['ler', 'leio, lês, lê, lemos, leem'], ['dizer', 'digo, dizes, diz, dizemos, dizem'], ['dormir', 'durmo, dormes, dorme…'], ['sair', 'saio, sais, sai, saímos, saem']] },
      ] },
    ],
    quiz: [
      { q: 'Eu ___ dois irmãos.', o: ['tenho', 'tem', 'tens', 'temos'], a: 0 },
      { q: 'Nós ___ ao cinema.', o: ['vamos', 'vão', 'vou', 'vai'], a: 0 },
      { q: 'Eu ___ o jantar.', o: ['faço', 'fazo', 'faz', 'fazes'], a: 0 },
      { q: '___ pagar com cartão? (можна мені)', o: ['Posso', 'Podo', 'Pode eu', 'Poso'], a: 0 },
      { q: 'Ela ___ um café.', o: ['quer', 'quere', 'queres', 'quero'], a: 0 },
      { q: 'Eles ___ (ter) uma casa.', o: ['têm', 'tem', 'temos', 'tenho'], a: 0 },
    ],
  },
  {
    id: 'pt-perfeito', title: 'Pretérito Perfeito', sub: 'Минуле, завершене', icon: '⏳', color: '#B784FF',
    steps: [
      { h: 'Коли вживаємо', b: [
        { t: 'p', s: 'Дія завершилась у минулому: **ontem** (вчора), **na semana passada**, **no ano passado**.' },
        { t: 'tbl', rows: [['', 'falar', 'comer', 'partir'], ['eu', 'fal**ei**', 'com**i**', 'part**i**'], ['tu', 'fal**aste**', 'com**este**', 'part**iste**'], ['ele / ela', 'fal**ou**', 'com**eu**', 'part**iu**'], ['nós', 'fal**ámos**', 'com**emos**', 'part**imos**'], ['eles', 'fal**aram**', 'com**eram**', 'part**iram**']] },
        { t: 'tip', s: 'У Португалії nós -ar пишеться з наголосом: falámos (минуле) ≠ falamos (тепер).' },
      ] },
      { h: 'Неправильні', b: [
        { t: 'tbl', rows: [['ser / ir', 'fui, foste, foi, fomos, foram'], ['ter', 'tive, tiveste, teve, tivemos, tiveram'], ['estar', 'estive, estiveste, esteve…'], ['fazer', 'fiz, fizeste, fez, fizemos, fizeram'], ['ver', 'vi, viste, viu, vimos, viram']] },
        { t: 'warn', s: 'Ser і ir у минулому однакові: Fui ao Porto (я їздив), Foi bom (було добре).' },
        { t: 'ex', s: ['Ontem fui ao cinema.', 'Учора я ходив у кіно.'] }, { t: 'ex', s: ['Comprei pão.', 'Я купив хліб.'] },
      ] },
    ],
    quiz: [
      { q: 'Ontem eu ___ (falar) com o chefe.', o: ['falei', 'falou', 'falo', 'falaste'], a: 0 },
      { q: 'Ela ___ (comer) peixe.', o: ['comeu', 'comi', 'come', 'comou'], a: 0 },
      { q: 'Nós ___ ao Porto.', o: ['fomos', 'vamos', 'fumos', 'foram'], a: 0 },
      { q: 'Eu ___ (fazer) o jantar.', o: ['fiz', 'fazi', 'fez', 'faço'], a: 0 },
      { q: 'Tu ___ (ver) o filme?', o: ['viste', 'vês', 'viu', 'vi'], a: 0 },
      { q: 'Eles ___ (ter) uma aula.', o: ['tiveram', 'teveram', 'têm', 'tinham'], a: 0 },
    ],
  },
  {
    id: 'pt-futuro', title: 'Майбутнє: ir + інфінітив', sub: 'vou falar, vais comer', icon: '🚀', color: '#3DA9FC',
    steps: [
      { h: 'Найпростіше майбутнє', b: [
        { t: 'f', s: '**ir** (vou, vais, vai, vamos, vão) + інфінітив' },
        { t: 'ex', s: ['Amanhã vou trabalhar.', 'Завтра я працюватиму.'] }, { t: 'ex', s: ['Vamos comer fora?', 'Поїмо десь не вдома?'] },
        { t: 'ex', s: ['Ela não vai sair hoje.', 'Вона сьогодні не виходитиме.'] },
      ] },
      { h: 'Слова-підказки', b: [
        { t: 'tbl', rows: [['amanhã', 'завтра'], ['logo', 'пізніше, згодом'], ['na próxima semana', 'наступного тижня'], ['no próximo ano', 'наступного року'], ['daqui a dois dias', 'через два дні']] },
        { t: 'tip', s: 'Замість «vou ir» кажуть просто **vou**: Amanhã vou ao Porto.' },
      ] },
    ],
    quiz: [
      { q: 'Amanhã eu ___ trabalhar.', o: ['vou', 'vai', 'irei a', 'fui'], a: 0 },
      { q: 'Nós ___ comer fora.', o: ['vamos', 'vão', 'vou', 'vais'], a: 0 },
      { q: 'Заперечення: Ela ___ sair.', o: ['não vai', 'vai não', 'não foi', 'nunca vou'], a: 0 },
      { q: '«Завтра я їду в Порту»:', o: ['Amanhã vou ao Porto.', 'Amanhã vou ir ao Porto.', 'Amanhã fui ao Porto.', 'Amanhã vai ao Porto eu.'], a: 0 },
      { q: 'Eles ___ estudar.', o: ['vão', 'vamos', 'vai', 'vou'], a: 0 },
      { q: 'na próxima semana —', o: ['наступного тижня', 'минулого тижня', 'цього тижня', 'щотижня'], a: 0 },
    ],
  },
];
