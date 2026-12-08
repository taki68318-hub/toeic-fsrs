import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'c:/Users/takig/OneDrive - 千葉大学/おあそび/toeic-fsrs';
const SOURCE_HTML = 'c:/Users/takig/OneDrive - 千葉大学/おあそび/index.html';
const DATA_DIR = path.join(ROOT, 'data');

const POS_JA_MAP = {
  noun: '名詞',
  n: '名詞',
  verb: '動詞',
  v: '動詞',
  adj: '形容詞',
  adjective: '形容詞',
  adv: '副詞',
  adverb: '副詞',
  prep: '前置詞',
  preposition: '前置詞',
  conj: '接続詞',
  conjunction: '接続詞',
  pron: '代名詞',
  pronoun: '代名詞',
  det: '限定詞',
  determiner: '限定詞',
  art: '冠詞',
  article: '冠詞',
  aux: '助動詞',
  modal: '助動詞',
  num: '数詞',
  number: '数詞',
  intj: '間投詞',
  interjection: '間投詞',
  'phrasal verb': '句動詞'
};

function mapPos(rawPos) {
  if (!rawPos) return '語句';
  if (Array.isArray(rawPos)) {
    const mapped = rawPos.map(p => POS_JA_MAP[String(p).toLowerCase()] || '').filter(Boolean);
    return mapped.length ? Array.from(new Set(mapped)).slice(0, 2).join('/') : '語句';
  }
  const key = String(rawPos).trim().toLowerCase();
  if (POS_JA_MAP[key]) return POS_JA_MAP[key];
  const parts = key.split(/[/,\s]+/).map(p => POS_JA_MAP[p]).filter(Boolean);
  return parts.length ? Array.from(new Set(parts)).slice(0, 2).join('/') : String(rawPos);
}

const NGSL_OVERRIDES = {
  // High-frequency function words & core words for crisp Japanese glosses
  the: 'その・あの（定冠詞）',
  be: '〜である・存在する',
  and: '〜と・そして',
  of: '〜の',
  to: '〜へ・〜するために',
  a: '1つの・ある（不定冠詞）',
  in: '〜の中に・〜で',
  have: '持っている・〜がある',
  it: 'それ',
  you: 'あなた（たち）',
  he: '彼',
  for: '〜のために・〜の間',
  they: '彼ら・それら',
  not: '〜ない（否定）',
  that: 'あれ・その・〜ということ',
  we: '私たち',
  on: '〜の上に・〜に（曜日/日付）',
  with: '〜と一緒に・〜を使って',
  this: 'これ・この',
  i: '私',
  do: 'する・行う',
  as: '〜として・〜のように',
  at: '〜に（場所/時刻）',
  but: 'しかし・〜を除いて',
  by: '〜によって・〜までに',
  from: '〜から',
  or: 'または・あるいは',
  an: '1つの・ある（不定冠詞）',
  will: '〜だろう・〜するつもりだ',
  my: '私の',
  one: '1・1つ・ある人',
  all: 'すべて（の）',
  would: '〜だろう・〜したものだ',
  there: 'そこに・〜がある',
  their: '彼らの・それらの',
  what: '何・〜すること',
  so: 'とても・だから',
  up: '上へ・起きて',
  out: '外へ・出て',
  if: 'もし〜なら・〜かどうか',
  about: '〜について・約',
  who: '誰・〜する人',
  get: '得る・着く・〜になる',
  which: 'どちら・〜するところの',
  go: '行く・進む',
  me: '私を・私に',
  when: 'いつ・〜するとき',
  make: '作る・〜させる',
  can: '〜できる・缶',
  like: '〜のように・好む',
  time: '時間・時代・回数',
  no: 'いいえ・〜ない',
  just: 'ちょうど・ただ〜だけ',
  him: '彼を・彼に',
  know: '知っている・分かる',
  take: '取る・連れて行く・時間がかかる',
  people: '人々・国民',
  into: '〜の中へ',
  year: '年・1年間',
  your: 'あなたの',
  good: '良い・上手な',
  some: 'いくつかの・いくらかの',
  could: '〜できた・〜かもしれない',
  them: '彼らを・それらを',
  see: '見る・会う・分かる',
  other: '他の・別の',
  than: '〜よりも',
  then: 'その時・それから',
  now: '今・現在',
  look: '見る・〜に見える',
  only: 'ただ〜だけ・唯一の',
  come: '来る・到着する',
  its: 'それの',
  over: '〜を超えて・終わって',
  think: '思う・考える',
  also: '〜もまた',
  back: '後ろへ・戻る・背中',
  after: '〜の後で',
  use: '使う・利用する',
  two: '2・2つ',
  how: 'どのように・どれくらい',
  our: '私たちの',
  work: '働く・仕事・機能する',
  first: '最初の・1番目に',
  well: 'よく・上手に・健康な',
  way: '方法・道・方向',
  even: '〜さえ・平らな',
  new: '新しい',
  want: '欲しい・〜したい',
  because: 'なぜなら〜だから',
  any: 'いくつかの・どんな〜でも',
  these: 'これら（の）',
  give: '与える・渡す',
  day: '日・1日・昼間',
  most: '最も・大部分の',
  us: '私たちを・私たちに',
  // Missing 61 NGSL words in EJDict (US spelling / modern terms / single letters)
  program: 'プログラム・計画・番組',
  story: '物語・話・階',
  center: '中心・センター・中央',
  color: '色・色彩',
  role: '役割・役',
  organization: '組織・団体・構成',
  percent: 'パーセント・割合',
  realize: '気づく・実現する',
  employee: '従業員・社員',
  behavior: '行動・振る舞い',
  recognize: '認識する・見覚えている・認める',
  organize: '整理する・組織する・主催する',
  favorite: 'お気に入りの・大好きな',
  connection: 'つながり・関係・接続',
  favor: '好意・親切・賛成する',
  eventually: '最終的に・ついに',
  labor: '労働・労働力・苦労',
  'e-mail': '電子メール',
  defense: '防衛・防御・弁護',
  neighbor: '隣人・近所の人',
  mass: '質量・大量・大衆',
  tire: 'タイヤ・疲れさせる',
  theater: '劇場・映画館',
  onto: '〜の上へ',
  judgment: '判断・判決・意見',
  license: '免許・許可証・認可する',
  honor: '名誉・敬意・称える',
  analyze: '分析する・調査する',
  neighborhood: '近所・周辺地域',
  draft: '下書き・草案・徴兵',
  emphasize: '強調する・重視する',
  effectively: '効果的に・実質的に',
  gray: '灰色（の）・グレー',
  prize: '賞・賞品・景品',
  anymore: 'もはや（〜ない）',
  meter: 'メートル・計測器',
  database: 'データベース',
  initially: '最初は・当初は',
  adviser: '助言者・顧問・アドバイザー',
  criticize: '批判する・批評する',
  characterize: '特徴づける・性格づける',
  specialize: '専門にする・専攻する',
  offense: '違反・攻撃・無礼',
  teenager: '10代の若者',
  cigarette: '紙巻きタバコ',
  ethnic: '民族の・人種的な',
  dialog: '対話・会話・ダイアログ',
  fulfill: '果たす・満たす・達成する',
  genetic: '遺伝の・遺伝学的な',
  humor: 'ユーモア・機嫌',
  implementation: '実施・実行・実装',
  catalog: 'カタログ・目録',
  biological: '生物学的な',
  harbor: '港・避難所・抱く',
  summarize: '要約する・まとめる',
  comprise: '〜から成る・構成する',
  website: 'ウェブサイト',
  theoretical: '理論上の・理論的な',
  blog: 'ブログ',
  okay: '大丈夫な・問題ない・了解'
};

function cleanEjMeaning(raw) {
  if (!raw) return '';
  const parts = raw.split(/\s+\/\s+/);
  const picked = [];
  const seen = new Set();

  const pushTerm = (t) => {
    let s = t
      .replace(/《[^》]*》/g, '')
      .replace(/〈[^〉]*〉/g, '')
      .replace(/\[[^\]]*\]/g, '')
      .replace(/\([^)]*\)/g, '')
      .replace(/（[^）]*）/g, '')
      .replace(/^[…〜~]+[をのにはがでへと]?\s*/g, '')
      .replace(/[;；].*$/, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!s) return;
    if (!/[ぁ-んァ-ヶ一-龠]/.test(s)) return;
    if (/^[名動形副代接前助間自他複単]+$/.test(s)) return;
    if (/^(させる|する|の過去|の複数|の比較|の最上|の短縮|の略|=)/.test(s)) return;
    if (s.length > 26) s = s.slice(0, 26);
    if (!seen.has(s)) {
      seen.add(s);
      picked.push(s);
    }
  };

  // First pass: extract emphasized 『...』 terms
  for (const p of parts) {
    const matches = p.match(/『([^』]+)』/g);
    if (matches) {
      for (const m of matches) {
        pushTerm(m.slice(1, -1));
        if (picked.length >= 3) break;
      }
    }
    if (picked.length >= 3) break;
  }

  // Second pass: extract general glosses if fewer than 2 terms
  if (picked.length < 2) {
    for (const p of parts) {
      let cleaned = p
        .replace(/《[^》]*》/g, '')
        .replace(/〈[^〉]*〉/g, '')
        .replace(/\[[^\]]*\]/g, '')
        .replace(/\([^)]*\)/g, '')
        .replace(/（[^）]*）/g, '')
        .replace(/[『』「」]/g, '')
        .replace(/^[…〜~\s]+/, '')
        .trim();
      for (const seg of cleaned.split(/[、,;；]/)) {
        pushTerm(seg);
        if (picked.length >= 3) break;
      }
      if (picked.length >= 3) break;
    }
  }

  let res = picked.join('・');
  if (res.length > 34 && picked.length > 1) {
    res = picked.slice(0, 2).join('・');
  }
  return res;
}

function lookupEj(word, ejExact, ejLower) {
  const w = String(word || '').trim();
  const lw = w.toLowerCase();
  if (NGSL_OVERRIDES[lw]) return NGSL_OVERRIDES[lw];

  const candidates = [w, lw];
  // US -> UK spelling variants
  if (lw.endsWith('ize')) candidates.push(lw.slice(0, -3) + 'ise');
  if (lw.endsWith('ization')) candidates.push(lw.slice(0, -7) + 'isation');
  if (lw.endsWith('yze')) candidates.push(lw.slice(0, -3) + 'yse');
  if (lw.includes('or')) candidates.push(lw.replace(/or\b/, 'our'));
  if (lw.endsWith('er')) candidates.push(lw.slice(0, -2) + 're');
  if (lw.endsWith('se')) candidates.push(lw.slice(0, -2) + 'ce');
  if (lw.endsWith('og')) candidates.push(lw + 'ue');
  if (lw.includes('-')) candidates.push(lw.replace(/-/g, ''));
  if (lw === 'gray') candidates.push('grey');
  if (lw === 'tire') candidates.push('tyre');
  if (lw === 'plow') candidates.push('plough');
  if (lw === 'program') candidates.push('programme');

  for (const cand of candidates) {
    const raw = ejExact.get(cand) || ejLower.get(cand);
    if (raw) {
      const m = cleanEjMeaning(raw);
      if (m) return m;
      const refMatch = raw.match(/^\s*=\s*([A-Za-z][A-Za-z-]*)/);
      if (refMatch) {
        const refRaw = ejExact.get(refMatch[1]) || ejLower.get(refMatch[1].toLowerCase());
        if (refRaw) {
          const rm = cleanEjMeaning(refRaw);
          if (rm) return rm;
        }
      }
    }
  }
  return '';
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function makeNgslCloze(word, example) {
  const ex = String(example || '').trim();
  if (!ex) return { cloze: 'Use the word _____ in daily English.', actualForm: '' };
  const esc = escapeRegExp(word);
  const reExact = new RegExp(`\\b${esc}\\b`, 'i');
  const m1 = ex.match(reExact);
  if (m1) {
    return { cloze: ex.replace(reExact, '_____'), actualForm: '' };
  }
  const stem = escapeRegExp(word.slice(0, Math.max(2, word.length - 1)));
  const reStem = new RegExp(`\\b${stem}[a-z]*\\b`, 'i');
  const m2 = ex.match(reStem);
  if (m2) {
    return {
      cloze: ex.replace(reStem, '_____'),
      actualForm: m2[0].toLowerCase() !== word.toLowerCase() ? m2[0] : ''
    };
  }
  return { cloze: 'Use the word _____ in daily English.', actualForm: '' };
}

function guessTslPos(word, meaning) {
  const w = word.toLowerCase();
  const m = meaning || '';
  if (w.endsWith('ly')) return '副詞';
  if (w.endsWith('tion') || w.endsWith('sion') || w.endsWith('ment') || w.endsWith('ness') || w.endsWith('ity') || w.endsWith('ance') || w.endsWith('ence')) return '名詞';
  if (w.endsWith('able') || w.endsWith('ible') || w.endsWith('ous') || w.endsWith('ful') || w.endsWith('less') || w.endsWith('ive') || w.endsWith('al') || w.endsWith('ic')) return '形容詞';
  if (m.endsWith('する') || m.endsWith('る')) return '動詞';
  return '語句';
}

function makeTslCloze(pos) {
  if (pos.includes('動詞')) return 'Our team plans to _____ this business task before the deadline.';
  if (pos.includes('形容詞')) return 'The manager reviewed the _____ proposal during the meeting.';
  if (pos.includes('副詞')) return 'The staff completed the client request _____ this morning.';
  return 'Please check the _____ mentioned in the company memo.';
}

function compactCard(c) {
  const out = {
    id: c.id,
    w: c.w,
    p: c.p,
    m: c.m,
    r: c.r,
    lv: c.lv,
    t: c.t,
    ex: c.ex
  };
  if (c.def) out.def = c.def;
  if (c.ja) out.ja = c.ja;
  if (c.ph) out.ph = c.ph;
  if (c.et) out.et = c.et;
  if (c.cf) out.cf = c.cf;
  if (c.cp) out.cp = c.cp;
  if (c.cx && c.cx.length) out.cx = c.cx;
  if (c.hc) out.hc = 1;
  if (c.af) out.af = c.af;
  return out;
}

function applyStarterEnrichment(baseCard, starter) {
  const enriched = Object.assign({}, baseCard, {
    id: starter.id,
    p: starter.pos || baseCard.p,
    m: starter.meaning || baseCard.m,
    t: starter.tag || baseCard.t,
    ex: starter.cloze || baseCard.ex,
    ja: starter.clozeJa || baseCard.ja,
    ph: starter.phonetic || baseCard.ph,
    et: starter.etymology || baseCard.et,
    cf: starter.confusable || baseCard.cf,
    cp: starter.confusablePair || baseCard.cp,
    cx: (Array.isArray(starter.contexts) && starter.contexts.length > 0) ? starter.contexts : baseCard.cx,
    hc: undefined
  });
  return enriched;
}

async function main() {
  console.log('Reading original STARTER_CARDS...');
  const srcHtml = fs.readFileSync(SOURCE_HTML, 'utf8');
  const m = srcHtml.match(/const STARTER_CARDS = (\[[\s\S]*?\r?\n\]);/);
  if (!m) throw new Error('STARTER_CARDS not found in source index.html');
  const starterCards = JSON.parse(m[1]);
  const starterByWord = new Map(starterCards.map(s => [s.word.toLowerCase(), s]));

  console.log('Fetching NGSL 1.2...');
  const ngslText = await (await fetch('https://raw.githubusercontent.com/tom2023n/NGSL1.2/main/words.js')).text();
  const ngslList = JSON.parse(ngslText.replace(/^window\.NGSL_WORDS\s*=\s*/, '').replace(/;\s*$/, ''));
  if (ngslList.length !== 2809) throw new Error(`Expected 2809 NGSL words, got ${ngslList.length}`);

  console.log('Fetching TSL 1.2 parts 1..25...');
  const tslParts = await Promise.all(
    Array.from({ length: 25 }, (_, i) =>
      fetch(`https://raw.githubusercontent.com/TKomi/FlashCard-Data/master/tsl/part${i + 1}.json`).then(r => {
        if (!r.ok) throw new Error(`TSL part${i + 1}.json HTTP ${r.status}`);
        return r.json();
      })
    )
  );
  const tslList = tslParts.flat();
  if (tslList.length !== 1250) throw new Error(`Expected 1250 TSL words, got ${tslList.length}`);

  console.log('Fetching EJDict (a..z)...');
  const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
  const ejTexts = await Promise.all(
    letters.map(l =>
      fetch(`https://raw.githubusercontent.com/kujirahand/EJDict/master/src/${l}.txt`).then(r => {
        if (!r.ok) throw new Error(`EJDict ${l}.txt HTTP ${r.status}`);
        return r.text();
      })
    )
  );
  const ejExact = new Map();
  const ejLower = new Map();
  for (const t of ejTexts) {
    for (const line of t.split(/\r?\n/)) {
      const idx = line.indexOf('\t');
      if (idx <= 0) continue;
      const head = line.slice(0, idx).trim();
      const body = line.slice(idx + 1).trim();
      if (!ejExact.has(head)) ejExact.set(head, body);
      const lk = head.toLowerCase();
      if (!ejLower.has(lk)) ejLower.set(lk, body);
    }
  }

  console.log('Fetching snoozytalk-lexicon for POS metadata...');
  const lexJson = await (await fetch('https://raw.githubusercontent.com/snoozylab/snoozytalk-lexicon/main/data/lexicon.json')).json();
  const posByWord = new Map();
  for (const e of lexJson.entries || []) {
    if (e.id && Array.isArray(e.pos) && e.pos.length > 0) {
      posByWord.set(e.id.toLowerCase(), e.pos);
    }
  }

  const usedStarterIds = new Set();
  const missingNgsl = [];

  // Build NGSL cards (5 packs: 560, 560, 560, 560, 569)
  const ngslCards = ngslList.map((item, idx) => {
    const rank = idx + 1;
    const lvNum = rank <= 560 ? 1 : rank <= 1120 ? 2 : rank <= 1680 ? 3 : rank <= 2240 ? 4 : 5;
    const lv = `ngsl-${lvNum}`;
    const levelLabel = `NGSL Lv${lvNum}`;
    const { cloze, actualForm } = makeNgslCloze(item.word, item.example);
    const meaning = lookupEj(item.word, ejExact, ejLower);
    if (!meaning) {
      missingNgsl.push({ rank, word: item.word, raw: ejExact.get(item.word) || ejLower.get(item.word.toLowerCase()) || '' });
    }
    let card = {
      id: `ngsl-${String(rank).padStart(4, '0')}`,
      w: item.word,
      p: mapPos(item.partOfSpeech),
      m: meaning,
      r: rank,
      lv,
      t: levelLabel,
      ex: cloze,
      def: item.definition || '',
      af: actualForm
    };
    const starter = starterByWord.get(item.word.toLowerCase());
    if (starter) {
      usedStarterIds.add(starter.id);
      card = applyStarterEnrichment(card, starter);
    }
    return compactCard(card);
  });

  if (missingNgsl.length > 0) {
    console.error('Missing NGSL meanings:', JSON.stringify(missingNgsl, null, 2));
    throw new Error(`Missing ${missingNgsl.length} NGSL meanings`);
  }

  // Build TSL cards (2 packs: 625, 625 + 15 remaining starter cards)
  const tslCards = tslList.map((item, idx) => {
    const rank = idx + 1;
    const lvNum = rank <= 625 ? 1 : 2;
    const lv = `tsl-${lvNum}`;
    const levelLabel = `TSL Lv${lvNum}`;
    const word = String(item.word || '').trim();
    const tkomiAns = String((item.quiz && item.quiz.answer) || '').trim();
    const ejAns = lookupEj(word, ejExact, ejLower);
    let meaning = tkomiAns;
    if (!meaning || !/[ぁ-んァ-ヶ一-龠]/.test(meaning)) {
      meaning = ejAns;
    }
    if (!meaning || !/[ぁ-んァ-ヶ一-龠]/.test(meaning)) {
      throw new Error(`Missing Japanese meaning for TSL #${rank}: ${word}`);
    }
    const rawPos = posByWord.get(word.toLowerCase());
    const pos = rawPos ? mapPos(rawPos) : guessTslPos(word, meaning);
    let card = {
      id: `tsl-${String(rank + 1000).padStart(4, '0')}`,
      w: word,
      p: pos,
      m: meaning,
      r: rank,
      lv,
      t: levelLabel,
      ex: makeTslCloze(pos),
      hc: 1
    };
    const starter = starterByWord.get(word.toLowerCase());
    if (starter && !usedStarterIds.has(starter.id)) {
      usedStarterIds.add(starter.id);
      card = applyStarterEnrichment(card, starter);
    }
    return compactCard(card);
  });

  // Append remaining 15 starter cards into tsl-2
  let extraRank = 1251;
  for (const s of starterCards) {
    if (!usedStarterIds.has(s.id)) {
      usedStarterIds.add(s.id);
      tslCards.push(compactCard({
        id: s.id,
        w: s.word,
        p: s.pos || '語句',
        m: s.meaning,
        r: extraRank++,
        lv: 'tsl-2',
        t: s.tag || 'TSL厳選',
        ex: s.cloze,
        ja: s.clozeJa,
        ph: s.phonetic,
        et: s.etymology,
        cf: s.confusable,
        cp: s.confusablePair,
        cx: s.contexts
      }));
    }
  }

  const packs = {
    'ngsl-1': ngslCards.slice(0, 560),
    'ngsl-2': ngslCards.slice(560, 1120),
    'ngsl-3': ngslCards.slice(1120, 1680),
    'ngsl-4': ngslCards.slice(1680, 2240),
    'ngsl-5': ngslCards.slice(2240),
    'tsl-1': tslCards.slice(0, 625),
    'tsl-2': tslCards.slice(625)
  };

  fs.mkdirSync(DATA_DIR, { recursive: true });
  const allCards = [];
  for (const [name, list] of Object.entries(packs)) {
    const outPath = path.join(DATA_DIR, `${name}.json`);
    const jsonStr = JSON.stringify(list);
    fs.writeFileSync(outPath, jsonStr, 'utf8');
    console.log(`Wrote ${name}.json: ${list.length} cards (${(jsonStr.length / 1024).toFixed(1)} KB)`);
    allCards.push(...list);
  }

  // Strict validation
  const seenIds = new Set();
  for (const c of allCards) {
    if (seenIds.has(c.id)) throw new Error(`Duplicate ID: ${c.id}`);
    seenIds.add(c.id);
    if (!c.w || !c.m) throw new Error(`Empty word/meaning for ${c.id}`);
    if (!/[ぁ-んァ-ヶ一-龠]/.test(c.m)) throw new Error(`No Japanese in meaning for ${c.id} (${c.w}): ${c.m}`);
    if (c.m.includes('\uFFFD') || c.w.includes('\uFFFD')) throw new Error(`Replacement char in ${c.id}`);
  }
  for (const s of starterCards) {
    if (!seenIds.has(s.id)) throw new Error(`Missing starter ID: ${s.id}`);
  }

  console.log(`Validation passed! Total cards: ${allCards.length}`);
  console.log('Sample NGSL Lv1:', JSON.stringify(packs['ngsl-1'].slice(0, 3), null, 2));
  console.log('Sample NGSL Lv3:', JSON.stringify(packs['ngsl-3'].slice(0, 2), null, 2));
  console.log('Sample TSL Lv1:', JSON.stringify(packs['tsl-1'].slice(0, 3), null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
