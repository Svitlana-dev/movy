/* Нагадування про повторення. Файл спільний для сторінки і service worker.
   Власного сервера немає, тому «будильником» працює безкоштовний ntfy.sh: туди йде лише випадковий код
   і час, коли розбудити телефон. Слова, переклади і прогрес нікуди не надсилаються —
   скільки слів чекає, телефон рахує сам у момент сповіщення. */
const NTF = (() => {
  const HOST = 'https://ntfy.sh';
  const VAPID = 'BEMjM0sNxh41x0a6Lz3YaqkJ7AUhZefxsOQgw-at69i0fM1CybVBcj7-QQXf4N_tPCgFnOXdRbQ5jrSrr9Yg9Lc';
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;
  const DEF = { on: false, from: 9, to: 21, gap: 3 };

  /* ---------- Сховище, яке бачить і service worker ---------- */
  const db = () => new Promise((ok, no) => { const r = indexedDB.open('movy-reminders', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const tx = async (mode, f) => { const d = await db(); try { return await new Promise((ok, no) => { const t = d.transaction('kv', mode), q = f(t.objectStore('kv')); t.oncomplete = () => ok(q.result); t.onerror = () => no(t.error); }); } finally { d.close(); } };
  const get = k => tx('readonly', s => s.get(k));
  const set = (k, v) => tx('readwrite', s => s.put(v, k));
  const cfg = async () => Object.assign({}, DEF, await get('cfg'));
  const dueAll = async () => { const d = (await get('due')) || {}; return Object.values(d).flat(); };

  /* ---------- Коли нагадувати ---------- */
  // Зсуває час у дозволені години (наприклад, 9:00–21:00)
  function fit(t, c){
    const d = new Date(t), h = d.getHours();
    if (h >= c.to){ d.setDate(d.getDate() + 1); d.setHours(c.from, 0, 0, 0); }
    else if (h < c.from) d.setHours(c.from, 0, 0, 0);
    return d.getTime();
  }
  // dues — моменти повторення всіх слів; last — коли було попереднє нагадування (0, якщо людина щойно в застосунку).
  // ntfy приймає відкладені повідомлення максимум на 3 дні, тож плануємо до трьох, а кожне наступне доплановує далі.
  function plan(dues, c, now, last = 0){
    if (!dues.length) return [];
    const out = [], gap = c.gap * HOUR;
    for (let k = 0; k < 3; k++){
      let t = Infinity;
      for (const d of dues) t = Math.min(t, !last ? (d > now ? d + 3 * MIN : now + gap) : d > last ? Math.max(d + 3 * MIN, last + gap) : last + DAY);
      t = fit(t, c);
      if (t > now + 70 * HOUR) break;
      out.push(t); last = t;
    }
    return out.length ? out : [fit(now + 48 * HOUR, c)];
  }

  /* ---------- Обмін із ntfy ---------- */
  const post = async (path, body, method = 'POST') => { const r = await fetch(HOST + path, { method, body: JSON.stringify(body) }); if (!r.ok) throw new Error('ntfy ' + r.status); return r; };
  const keys = sub => { const j = sub.toJSON(); return { endpoint: j.endpoint, auth: j.keys.auth, p256dh: j.keys.p256dh }; };
  const newTopic = () => 'movy-' + [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
  const key = () => Uint8Array.from(atob(VAPID.replace(/-/g, '+').replace(/_/g, '/')), x => x.charCodeAt(0));
  async function subscribe(reg){
    const old = await reg.pushManager.getSubscription();
    if (old){
      const k = old.options && old.options.applicationServerKey, a = k ? new Uint8Array(k) : null, b = key();
      if (a && a.length === b.length && a.every((x, i) => x === b[i])) return old;
      await old.unsubscribe();
    }
    return reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key() });
  }
  // Новий план = новий випадковий код: старі заплановані повідомлення лишаються без адресата
  async function sync(reg, { last = 0, force = false } = {}){
    const c = await cfg(); if (!c.on) return null;
    const dues = await dueAll(), now = Date.now();
    const sig = [dues.length, dues.reduce((s, d) => s + d % 1e9, 0), c.from, c.to, c.gap].join(':'), prev = await get('plan');
    if (!force && !last && prev && prev.sig === sig && prev.times[0] > now) return prev.times;
    const times = plan(dues, c, now, last), sub = await subscribe(reg), topic = newTopic();
    for (const t of times) await post('', { topic, message: 'review', delay: String(Math.round(t / 1000)) });
    await post('/v1/webpush', { ...keys(sub), topics: [topic] });
    await set('plan', { sig, times, topic });
    return times;
  }
  async function test(reg, sec = 10){
    const p = await get('plan'); if (!p || !p.topic) throw new Error('no plan');
    await post('', { topic: p.topic, message: 'test', delay: String(Math.round(Date.now() / 1000) + sec) });
  }
  async function off(reg){
    const c = await cfg(); await set('cfg', { ...c, on: false }); await set('plan', null);
    const s = await reg.pushManager.getSubscription();
    if (s){ try { await post('/v1/webpush', keys(s), 'DELETE'); } catch(e){} await s.unsubscribe(); }
  }
  async function counts(now = Date.now()){
    const d = (await get('due')) || {}, r = {}; for (const l in d) r[l] = d[l].filter(x => x <= now).length; return r;
  }
  return { get, set, cfg, plan, fit, sync, subscribe, test, off, counts, DEF };
})();
