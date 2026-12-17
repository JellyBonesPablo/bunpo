// Romaji → hiragana, for typing answers without a Japanese keyboard.
// Hepburn and kunrei spellings both work: shi/si, chi/ti, tsu/tu, fu/hu, ji/zi.
// "n" becomes ん before a consonant or at the end; double consonants become っ.
(function () {
  const M = {};
  const rows = {
    '': 'あいうえお', k: 'かきくけこ', g: 'がぎぐげご', s: 'さしすせそ', z: 'ざじずぜぞ',
    t: 'たちつてと', d: 'だぢづでど', n: 'なにぬねの', h: 'はひふへほ', b: 'ばびぶべぼ',
    p: 'ぱぴぷぺぽ', m: 'まみむめも', r: 'らりるれろ',
  };
  for (const c in rows) 'aiueo'.split('').forEach((v, i) => { M[c + v] = rows[c][i]; });
  Object.assign(M, {
    ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', wi: 'うぃ', we: 'うぇ',
    shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', di: 'ぢ', du: 'づ',
    ja: 'じゃ', ju: 'じゅ', jo: 'じょ', je: 'じぇ',
    sha: 'しゃ', shu: 'しゅ', sho: 'しょ', she: 'しぇ',
    cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', che: 'ちぇ',
    fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', ti: 'ち', tu: 'つ', si: 'し', zi: 'じ', hu: 'ふ',
    xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ',
    xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', xtu: 'っ', ltu: 'っ', xtsu: 'っ', ltsu: 'っ',
    '-': 'ー', ',': '、', '.': '。', '?': '？', '!': '！',
  });
  const Y = { k: 'き', g: 'ぎ', n: 'に', h: 'ひ', b: 'び', p: 'ぴ', m: 'み', r: 'り', s: 'し', z: 'じ', j: 'じ', t: 'ち', c: 'ち', d: 'ぢ' };
  for (const c in Y) { M[c + 'ya'] = Y[c] + 'ゃ'; M[c + 'yu'] = Y[c] + 'ゅ'; M[c + 'yo'] = Y[c] + 'ょ'; }

  function toHiragana(input) {
    const s = input.toLowerCase();
    let out = '';
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      const nx = s[i + 1];
      if (!/[a-z'\-,.?!]/.test(ch)) { out += ch; i++; continue; }
      // っ: doubled consonant (kk, tt, ss...) or "tch"
      if (/[bcdfghjkmpqrstvwxyz]/.test(ch) && (nx === ch || (ch === 't' && nx === 'c'))) { out += 'っ'; i++; continue; }
      if (ch === 'n') {
        if (nx === "'") { out += 'ん'; i += 2; continue; }
        if (nx === undefined) { out += 'ん'; i++; continue; }
        if (nx === 'n' && s[i + 2] === undefined) { out += 'ん'; i += 2; continue; }
        if (!/[aiueoy]/.test(nx)) { out += 'ん'; i++; continue; }
      }
      let hit = false;
      for (let len = 4; len > 0; len--) {
        const k = s.substr(i, len);
        if (M[k]) { out += M[k]; i += len; hit = true; break; }
      }
      if (!hit) { out += ch; i++; }
    }
    return out;
  }

  const kataToHira = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

  window.Kana = { toHiragana, kataToHira, hasRomaji: (s) => /[a-zA-Z]/.test(s) };
})();
