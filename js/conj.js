// Verb and adjective conjugation, used to generate form drills for the lessons
// that introduce a new form (e.g. lesson 14 → て-form, lesson 37 → passive).
(function () {
  // [dictionary form, reading, group, meaning, basic-only?]
  const VERBS = [
    ['書く', 'かく', 1, 'write'], ['行く', 'いく', 1, 'go'], ['飲む', 'のむ', 1, 'drink'],
    ['買う', 'かう', 1, 'buy'], ['待つ', 'まつ', 1, 'wait'], ['帰る', 'かえる', 1, 'go home'],
    ['話す', 'はなす', 1, 'speak'], ['遊ぶ', 'あそぶ', 1, 'play'], ['急ぐ', 'いそぐ', 1, 'hurry'],
    ['死ぬ', 'しぬ', 1, 'die', true], ['読む', 'よむ', 1, 'read'], ['撮る', 'とる', 1, 'take (a photo)'],
    ['会う', 'あう', 1, 'meet'], ['持つ', 'もつ', 1, 'hold, carry'], ['休む', 'やすむ', 1, 'rest'],
    ['泳ぐ', 'およぐ', 1, 'swim'], ['呼ぶ', 'よぶ', 1, 'call'], ['使う', 'つかう', 1, 'use'],
    ['座る', 'すわる', 1, 'sit'], ['入る', 'はいる', 1, 'enter'], ['聞く', 'きく', 1, 'listen, ask'],
    ['貸す', 'かす', 1, 'lend'], ['置く', 'おく', 1, 'put'], ['歌う', 'うたう', 1, 'sing'],
    ['送る', 'おくる', 1, 'send'], ['洗う', 'あらう', 1, 'wash'], ['作る', 'つくる', 1, 'make'],
    ['食べる', 'たべる', 2, 'eat'], ['見る', 'みる', 2, 'see, watch'], ['起きる', 'おきる', 2, 'get up'],
    ['寝る', 'ねる', 2, 'sleep'], ['教える', 'おしえる', 2, 'teach'], ['開ける', 'あける', 2, 'open'],
    ['借りる', 'かりる', 2, 'borrow'], ['浴びる', 'あびる', 2, 'take (a shower)'], ['着る', 'きる', 2, 'wear'],
    ['忘れる', 'わすれる', 2, 'forget'], ['出る', 'でる', 2, 'go out, leave'], ['調べる', 'しらべる', 2, 'look up'],
    ['降りる', 'おりる', 2, 'get off'], ['始める', 'はじめる', 2, 'begin'], ['覚える', 'おぼえる', 2, 'memorize'],
    ['する', 'する', 3, 'do'], ['来る', 'くる', 3, 'come'], ['勉強する', 'べんきょうする', 3, 'study'],
    ['電話する', 'でんわする', 3, 'phone'], ['散歩する', 'さんぽする', 3, 'take a walk'], ['掃除する', 'そうじする', 3, 'clean'],
  ];
  // Verbs that take the regular お～になります / お～します patterns.
  const HON = ['帰る', '待つ', '書く', '読む', '使う', '持つ', '呼ぶ', '休む', '調べる', '入る', '送る'];
  const HUM = ['持つ', '送る', '待つ', '呼ぶ', '書く', '貸す', '調べる', '借りる', '手伝う', '届ける', '知らせる'];
  const EXTRA = { '手伝う': ['てつだう', 1, 'help'], '届ける': ['とどける', 2, 'deliver'], '知らせる': ['しらせる', 2, 'inform'] };

  const ROW = { う: 'わいうえお', く: 'かきくけこ', ぐ: 'がぎぐげご', す: 'さしすせそ', つ: 'たちつてと', ぬ: 'なにぬねの', ぶ: 'ばびぶべぼ', む: 'まみむめも', る: 'らりるれろ' };
  const TE = { う: 'って', つ: 'って', る: 'って', む: 'んで', ぶ: 'んで', ぬ: 'んで', く: 'いて', ぐ: 'いで', す: 'して' };
  const SURU = { masu: 'します', masen: 'しません', mashita: 'しました', masendeshita: 'しませんでした', te: 'して', ta: 'した', nai: 'しない', nakatta: 'しなかった', dict: 'する', pot: 'できる', vol: 'しよう', imp: 'しろ', ba: 'すれば', pass: 'される', caus: 'させる', stem: 'し' };
  const KURU = { masu: 'きます', masen: 'きません', mashita: 'きました', masendeshita: 'きませんでした', te: 'きて', ta: 'きた', nai: 'こない', nakatta: 'こなかった', dict: 'くる', pot: 'こられる', vol: 'こよう', imp: 'こい', ba: 'くれば', pass: 'こられる', caus: 'こさせる', stem: 'き' };
  const ICHI = { masu: 'ます', masen: 'ません', mashita: 'ました', masendeshita: 'ませんでした', te: 'て', ta: 'た', nai: 'ない', nakatta: 'なかった', dict: 'る', pot: 'られる', vol: 'よう', imp: 'ろ', ba: 'れば', pass: 'られる', caus: 'させる', stem: '' };

  // Conjugate one spelling (kanji or kana) of a verb.
  function conj(w, g, form, kana) {
    if (g === 3) {
      if (w.endsWith('来る') || w === 'くる') {
        const k = KURU[form];
        return w.slice(0, -2) + (kana ? k : '来' + k.slice(1));
      }
      return w.slice(0, -2) + SURU[form];
    }
    const base = w.slice(0, -1);
    if (g === 2) return base + ICHI[form];
    const last = w.slice(-1);
    const row = ROW[last];
    const iku = w === '行く' || w === 'いく';
    switch (form) {
      case 'stem': return base + row[1];
      case 'masu': return base + row[1] + 'ます';
      case 'masen': return base + row[1] + 'ません';
      case 'mashita': return base + row[1] + 'ました';
      case 'masendeshita': return base + row[1] + 'ませんでした';
      case 'te': return base + (iku ? 'って' : TE[last]);
      case 'ta': return base + (iku ? 'った' : TE[last].replace('て', 'た').replace('で', 'だ'));
      case 'nai': return base + row[0] + 'ない';
      case 'nakatta': return base + row[0] + 'なかった';
      case 'dict': return w;
      case 'pot': return base + row[3] + 'る';
      case 'vol': return base + row[4] + 'う';
      case 'imp': return base + row[3];
      case 'ba': return base + row[3] + 'ば';
      case 'pass': return base + row[0] + 'れる';
      case 'caus': return base + row[0] + 'せる';
    }
    return w;
  }
  const both = (v, form) => [conj(v[0], v[2], form, false), conj(v[1], v[2], form, true)];

  // ── Adjectives: [word, reading, type, meaning]
  const ADJ = [
    ['高い', 'たかい', 'i', 'expensive, tall'], ['大きい', 'おおきい', 'i', 'big'], ['小さい', 'ちいさい', 'i', 'small'],
    ['新しい', 'あたらしい', 'i', 'new'], ['古い', 'ふるい', 'i', 'old'], ['暑い', 'あつい', 'i', 'hot'],
    ['寒い', 'さむい', 'i', 'cold'], ['おもしろい', 'おもしろい', 'i', 'interesting'], ['おいしい', 'おいしい', 'i', 'tasty'],
    ['忙しい', 'いそがしい', 'i', 'busy'], ['楽しい', 'たのしい', 'i', 'fun'], ['難しい', 'むずかしい', 'i', 'difficult'],
    ['安い', 'やすい', 'i', 'cheap'], ['いい', 'いい', 'i', 'good'],
    ['静か', 'しずか', 'na', 'quiet'], ['有名', 'ゆうめい', 'na', 'famous'], ['親切', 'しんせつ', 'na', 'kind'],
    ['元気', 'げんき', 'na', 'well, lively'], ['暇', 'ひま', 'na', 'free'], ['きれい', 'きれい', 'na', 'pretty, clean'],
    ['便利', 'べんり', 'na', 'convenient'], ['にぎやか', 'にぎやか', 'na', 'lively'], ['ハンサム', 'ハンサム', 'na', 'handsome'],
  ];
  const iStem = (w) => (w === 'いい' ? 'よ' : w.slice(0, -1));
  function adjForms(a, form) {
    const out = [];
    for (const w of new Set([a[0], a[1]])) {
      if (a[2] === 'i') {
        const s = iStem(w);
        if (form === 'neg') out.push(s + 'くないです', s + 'くありません');
        if (form === 'past') out.push(s + 'かったです');
        if (form === 'pastneg') out.push(s + 'くなかったです', s + 'くありませんでした');
      } else {
        if (form === 'neg') out.push(...['じゃ', 'では'].flatMap((x) => [w + x + 'ありません', w + x + 'ないです']));
        if (form === 'past') out.push(w + 'でした');
        if (form === 'pastneg') out.push(...['じゃ', 'では'].flatMap((x) => [w + x + 'ありませんでした', w + x + 'なかったです']));
      }
    }
    return out;
  }

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const sample = (arr, n) => arr.slice().sort(() => Math.random() - 0.5).slice(0, n);

  // A verb drill question: show the ます-form, ask for another form.
  function verbQ(v, targetForm, label, fromForm = 'masu', extra = []) {
    const [k, r] = both(v, fromForm);
    let answers = both(v, targetForm);
    // Derived verbs (potential / passive / causative) also accepted in their ます-form.
    if (['pot', 'pass', 'caus'].includes(targetForm)) answers = answers.concat(answers.map((a) => a.slice(0, -1) + 'ます'));
    return {
      type: 't', drill: true, q: k, reading: k === r ? '' : r,
      en: `${v[3]} → ${label}`, answers: [...new Set(answers.concat(extra))],
    };
  }

  const LABEL = { te: 'て-form', nai: 'ない-form', dict: 'dictionary form', ta: 'た-form', pot: 'potential (plain)', vol: 'volitional (plain)', imp: 'imperative', ba: 'ば-conditional', pass: 'passive (plain)', caus: 'causative (plain)' };
  const BASIC_ONLY = ['pot', 'vol', 'imp', 'ba', 'pass', 'caus'];

  const DRILLS = {
    masu: { lesson: 4, label: 'ます-forms (ません・ました・ませんでした)', make() {
      const v = pick(VERBS.filter((x) => !x[4]));
      const [f, lbl] = pick([['masen', 'negative'], ['mashita', 'past'], ['masendeshita', 'past negative']]);
      return verbQ(v, f, lbl);
    } },
    adjneg: { lesson: 8, label: 'Adjective negatives', make() {
      const a = pick(ADJ);
      return { type: 't', drill: true, q: a[0] + 'です', reading: a[0] === a[1] ? '' : a[1] + 'です', en: `${a[3]} → negative (polite)`, answers: adjForms(a, 'neg') };
    } },
    adjpast: { lesson: 12, label: 'Adjective past forms', make() {
      const a = pick(ADJ);
      const [f, lbl] = pick([['past', 'past'], ['pastneg', 'past negative']]);
      return { type: 't', drill: true, q: a[0] + 'です', reading: a[0] === a[1] ? '' : a[1] + 'です', en: `${a[3]} → ${lbl} (polite)`, answers: adjForms(a, f) };
    } },
    plain: { lesson: 20, label: 'Polite → plain', make() {
      const v = pick(VERBS.filter((x) => !x[4]));
      const [from, to] = pick([['masu', 'dict'], ['masen', 'nai'], ['mashita', 'ta'], ['masendeshita', 'nakatta']]);
      return verbQ(v, to, 'plain form', from);
    } },
    hon: { lesson: 49, label: 'Honorific お～になります', make() {
      const w = pick(HON);
      const v = VERBS.find((x) => x[0] === w);
      const [k, r] = both(v, 'masu');
      const answers = both(v, 'stem').map((s) => 'お' + s + 'になります');
      return { type: 't', drill: true, q: k, reading: r, en: `${v[3]} → honorific (お～になります)`, answers };
    } },
    hum: { lesson: 50, label: 'Humble お～します', make() {
      const w = pick(HUM);
      const v = VERBS.find((x) => x[0] === w) || [w, ...EXTRA[w]];
      const [k, r] = both(v, 'masu');
      const answers = both(v, 'stem').map((s) => 'お' + s + 'します');
      return { type: 't', drill: true, q: k, reading: r, en: `${v[3]} → humble (お～します)`, answers };
    } },
  };
  for (const [form, lesson] of Object.entries({ te: 14, nai: 17, dict: 18, ta: 19, pot: 27, vol: 31, imp: 33, ba: 35, pass: 37, caus: 48 })) {
    DRILLS[form] = { lesson, label: LABEL[form], make() {
      const pool = VERBS.filter((x) => !(x[4] && BASIC_ONLY.includes(form)));
      return verbQ(pick(pool), form, LABEL[form]);
    } };
  }

  // n questions for a drill, avoiding repeated prompts where possible.
  function make(kind, n) {
    const d = DRILLS[kind];
    const out = [];
    const seen = new Set();
    for (let tries = 0; out.length < n && tries < n * 10; tries++) {
      const q = d.make();
      const key = q.q + q.en;
      if (seen.has(key)) continue;
      seen.add(key);
      q.lesson = d.lesson;
      q.id = `drill-${kind}-${key}`;
      out.push(q);
    }
    return out;
  }

  window.Conj = { DRILLS, make, conj, sample };
})();
