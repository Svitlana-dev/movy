/* Португальська: «Слово через часи». Особи: eu, tu, ele, ela, nós, eles.
   Форми дієслів: [eu, tu, ele/ela, nós, eles]. Неправильні — повністю, правильні рахуються за закінченням. */
const PT_DRILL = (() => {
  const PERS = ['eu', 'tu', 'ele', 'ela', 'nós', 'eles'], IX = { eu: 0, tu: 1, ele: 2, ela: 2, nós: 3, eles: 4 };
  // [додаток, стан (1 — без «щодня»), теперішній (якщо неправильний), минулий (якщо неправильний)]
  const V = {
    falar: ['português'], comer: ['peixe'], beber: ['água'], viver: ['em Lisboa', 1], morar: ['no Porto', 1],
    trabalhar: ['num escritório'], estudar: ['português'], abrir: ['a janela'], fechar: ['a porta'],
    chegar: ['cedo', 0, 0, ['cheguei', 'chegaste', 'chegou', 'chegámos', 'chegaram']],
    comprar: ['pão'], pagar: ['a conta', 0, 0, ['paguei', 'pagaste', 'pagou', 'pagámos', 'pagaram']],
    escrever: ['uma carta'], ajudar: ['a família'], esperar: ['o autocarro'], tomar: ['um café'],
    gostar: ['de música', 1], precisar: ['de ajuda', 1],
    dormir: ['bem', 0, ['durmo', 'dormes', 'dorme', 'dormimos', 'dormem']],
    ouvir: ['música', 0, ['ouço', 'ouves', 'ouve', 'ouvimos', 'ouvem']],
    fazer: ['o jantar', 0, ['faço', 'fazes', 'faz', 'fazemos', 'fazem'], ['fiz', 'fizeste', 'fez', 'fizemos', 'fizeram']],
    querer: ['um café', 1, ['quero', 'queres', 'quer', 'queremos', 'querem'], ['quis', 'quiseste', 'quis', 'quisemos', 'quiseram']],
    poder: ['ajudar', 1, ['posso', 'podes', 'pode', 'podemos', 'podem'], ['pude', 'pudeste', 'pôde', 'pudemos', 'puderam']],
    saber: ['a resposta', 1, ['sei', 'sabes', 'sabe', 'sabemos', 'sabem'], ['soube', 'soubeste', 'soube', 'soubemos', 'souberam']],
    conhecer: ['a cidade', 1, ['conheço', 'conheces', 'conhece', 'conhecemos', 'conhecem']],
    ir: ['ao cinema', 0, ['vou', 'vais', 'vai', 'vamos', 'vão'], ['fui', 'foste', 'foi', 'fomos', 'foram']],
    sair: ['de casa', 0, ['saio', 'sais', 'sai', 'saímos', 'saem'], ['saí', 'saíste', 'saiu', 'saímos', 'saíram']],
    ver: ['um filme', 0, ['vejo', 'vês', 'vê', 'vemos', 'veem'], ['vi', 'viste', 'viu', 'vimos', 'viram']],
    ler: ['um livro', 0, ['leio', 'lês', 'lê', 'lemos', 'leem'], ['li', 'leste', 'leu', 'lemos', 'leram']],
    dizer: ['olá', 0, ['digo', 'dizes', 'diz', 'dizemos', 'dizem'], ['disse', 'disseste', 'disse', 'dissemos', 'disseram']],
    vir: ['cedo', 0, ['venho', 'vens', 'vem', 'vimos', 'vêm'], ['vim', 'vieste', 'veio', 'viemos', 'vieram']],
    dar: ['um presente', 0, ['dou', 'dás', 'dá', 'damos', 'dão'], ['dei', 'deste', 'deu', 'demos', 'deram']],
  };
  const END = {
    ar: [['o', 'as', 'a', 'amos', 'am'], ['ei', 'aste', 'ou', 'ámos', 'aram']],
    er: [['o', 'es', 'e', 'emos', 'em'], ['i', 'este', 'eu', 'emos', 'eram']],
    ir: [['o', 'es', 'e', 'imos', 'em'], ['i', 'iste', 'iu', 'imos', 'iram']],
  };
  const form = (inf, t, i) => {
    const d = V[inf], irr = t === 'present' ? d[2] : d[3];
    if (irr) return irr[i];
    const st = inf.slice(0, -2), e = END[inf.slice(-2)];
    return st + e[t === 'present' ? 0 : 1][i];
  };
  const IRV = ['vou', 'vais', 'vai', 'vamos', 'vão'];
  const SER = [['sou', 'és', 'é', 'somos', 'são'], ['fui', 'foste', 'foi', 'fomos', 'foram']];
  const ESTAR = [['estou', 'estás', 'está', 'estamos', 'estão'], ['estive', 'estiveste', 'esteve', 'estivemos', 'estiveram']];
  const VER = [['vejo', 'vês', 'vê', 'vemos', 'veem'], ['vi', 'viste', 'viu', 'vimos', 'viram']];
  const TER = [['tenho', 'tens', 'tem', 'temos', 'têm'], ['tive', 'tiveste', 'teve', 'tivemos', 'tiveram']];
  // Прикметники: e — зі estar (стан), p — про людей; інакше — предмет
  const ADJ = {
    simpático: 'p', rápido: 'p',
    cansado: 'ep', contente: 'ep', triste: 'ep', ocupado: 'ep', doente: 'ep',
    grande: 'a casa', pequeno: 'o quarto', caro: 'o carro', barato: 'o bilhete', fácil: 'a aula', difícil: 'a palavra',
    quente: 'o café', frio: 'a água', cheio: 'o autocarro', limpo: 'a casa', novo: 'o carro', velho: 'o livro', bom: 'o vinho', mau: 'o tempo',
  };
  const fem = a => a === 'bom' ? 'boa' : a === 'mau' ? 'má' : a.endsWith('o') ? a.slice(0, -1) + 'a' : a;
  const plur = a => a === 'bom' ? 'bons' : /[aeiouáéíóú]$/.test(a) ? a + 's' : a.endsWith('il') ? a.slice(0, -2) + 'eis' : a.endsWith('el') ? a.slice(0, -2) + 'éis' : a.endsWith('al') ? a.slice(0, -2) + 'ais' : a.endsWith('ul') ? a.slice(0, -2) + 'uis' : a + 'es';
  // Іменники: речі купуємо (comprar), людей і тварин бачимо (ver). u — незлічуване (без артикля), v — ver
  const NOUN = {
    'o carro': 0, 'a casa': 0, 'a chave': 0, 'o bilhete': 0, 'o livro': 0, 'o apartamento': 0, 'o saco': 0, 'o casaco': 0,
    'o vestido': 0, 'a camisa': 0, 'a mesa': 0, 'a cadeira': 0, 'a cama': 0, 'a maçã': 0, 'o bolo': 0,
    'o pão': 'u', 'o queijo': 'u', 'a água': 'u', 'o café': 'u', 'o chá': 'u', 'o leite': 'u', 'o sumo': 'u',
    'o arroz': 'u', 'a fruta': 'u', 'a carne': 'u', 'o peixe': 'u', 'o vinho': 'u', 'a cerveja': 'u',
    'o cão': 'v', 'o gato': 'v', 'o irmão': 'v', 'a irmã': 'v', 'o amigo': 'v', 'a amiga': 'v', 'o filho': 'v', 'a filha': 'v', 'o médico': 'v', 'o professor': 'v',
  };
  const kind = w => V[w] ? 'verb' : ADJ[w] ? 'adj' : (w in NOUN) ? 'noun' : null;
  const tenses = [
    { id: 'present', name: 'Presente', hint: 'зараз, регулярно, завжди' },
    { id: 'past', name: 'Pretérito Perfeito', hint: 'минуле, завершене' },
    { id: 'future', name: 'Futuro: ir + infinitivo', hint: 'майбутнє: vou falar' },
  ];
  const forms = [['+', 'ствердження'], ['-', 'заперечення'], ['?', 'питання']];
  const subjects = (w, k) => k === 'adj' && !ADJ[w].includes('p') ? [ADJ[w]] : PERS;
  const kinds = {
    verb: { tag: 'Дієслово', col: '#8B7CFF', d: 'Змінюється саме слово: falo → falei → vou falar. Заперечення — «não» перед дієсловом, питання — той самий порядок слів з інтонацією.' },
    adj: { tag: 'Не дієслово · прикметник', col: '#3DDC97', d: 'Саме слово за часом не змінюється, лише за родом і числом: alto / alta / altos. Речення тримає ser (постійна якість) або estar (стан зараз).' },
    noun: { tag: 'Не дієслово · іменник', col: '#FFC857', d: 'Саме слово не змінюється. Речення тримає дієслово-помічник: для речей comprar (compro → comprei → vou comprar), для людей і тварин ver (vejo → vi → vou ver).' },
  };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  function sentence(w, k, t, f, s){
    const ti = t === 'present' ? 0 : 1, i = IX[s] ?? 2, neg = f === '-' ? 'não ' : '';
    let out;
    if (k === 'verb'){
      const [comp, stat] = V[w];
      const tm = { present: stat ? '' : 'todos os dias', past: stat ? 'no ano passado' : 'ontem', future: stat ? 'no próximo ano' : 'amanhã' }[t];
      const vf = t === 'future' ? (w === 'ir' ? IRV[i] : IRV[i] + ' ' + w) : form(w, t, i);
      out = [s, neg + vf, comp, t === 'future' && w === 'ir' ? 'amanhã' : tm].filter(Boolean).join(' ');
    } else if (k === 'noun'){
      const ty = NOUN[w], n = w.replace(/^(o|a|os|as) /, ''), femN = /^a /.test(w), see = ty === 'v';
      const obj = see ? w : ty === 'u' || f === '-' ? n : (femN ? 'uma ' : 'um ') + n;
      const helper = see ? 'ver' : 'comprar';
      const vf = t === 'future' ? IRV[i] + ' ' + helper : see ? VER[ti][i] : form('comprar', t, i);
      const tm = { present: see || ty === 'u' ? 'todos os dias' : '', past: 'ontem', future: 'amanhã' }[t];
      out = [s, neg + vf, obj, tm].filter(Boolean).join(' ');
    } else {
      const est = ADJ[w].includes('e'), B = est ? ESTAR : SER, inf = est ? 'estar' : 'ser';
      const thing = !ADJ[w].includes('p'), femS = s === 'ela' || /^a /.test(s), pl = s === 'nós' || s === 'eles';
      let a = pl ? plur(w) : femS ? fem(w) : w;
      if ((s === 'eu' || s === 'tu') && fem(w) !== w) a += ` (${fem(w)})`;
      if (s === 'nós' && fem(w) !== w) a += ` (${plur(fem(w))})`;
      const vf = t === 'future' ? IRV[i] + ' ' + inf : B[ti][i];
      const tm = est ? { present: 'hoje', past: 'ontem', future: 'amanhã' }[t] : thing ? '' : { present: '', past: 'ontem', future: 'amanhã' }[t];
      out = [s, neg + vf, a, tm].filter(Boolean).join(' ');
    }
    return cap(out) + (f === '?' ? '?' : '.');
  }
  return { tenses, forms, kind, subjects, sentence, kinds, lang: 'pt' };
})();
