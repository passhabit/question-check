/* Question Check, by Pass Habit. MIT License. No dependencies.
 *
 * Finds the ways a multiple-choice test gives its own answers away.
 */
(function (root) {
  'use strict';

  var LETTERS = 'ABCDEFGH';

  /**
   * Reads plain text. A question, then its choices, with a * on the right one:
   *   1. What is the capital of Oregon?
   *   A) Portland
   *   *B) Salem
   */
  function parse(text) {
    var out = [], q = null, gap = true;
    String(text).split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim();
      if (!line) { gap = true; return; }
      var fresh = gap || /^(?:Q\s*)?\d+[).:]\s+/i.test(line);
      gap = false;
      var c = line.match(/^(\*?)\s*\(?([A-Ha-h])[).:]\s+(.+)$/);
      if (c && q) {
        q.choices.push(c[3].trim());
        if (c[1]) q.keys.push(q.choices.length - 1);
        return;
      }
      if (q && !q.choices.length && !fresh) { q.stem += ' ' + line; return; }
      if (q && q.choices.length && !fresh) { q.choices[q.choices.length - 1] += ' ' + line; return; }
      q = { stem: line.replace(/^(?:Q\s*)?\d+[).:]\s+/i, ''), choices: [], keys: [] };
      out.push(q);
    });
    return out;
  }

  var COMMON = {};
  'a an the of to in on for and or is are was be by with at from as that this which what who when must may can if it does do not your you'
    .split(' ').forEach(function (w) { COMMON[w] = 1; });
  function words(s) {
    var seen = {};
    (s.toLowerCase().match(/[a-z0-9]+/g) || []).forEach(function (w) { if (!COMMON[w]) seen[w] = 1; });
    return Object.keys(seen);
  }
  function overlap(a, b) {
    if (!a.length || !b.length) return 0;
    var has = {}, both = 0;
    a.forEach(function (w) { has[w] = 1; });
    b.forEach(function (w) { if (has[w]) both++; });
    return both / (a.length + b.length - both);
  }
  function numbers(s) { return (s.match(/\d[\d,.]*/g) || []).join(' '); }

  // More than two standard errors above what luck would give
  function tooMany(count, n, chance) {
    return n >= 10 && count > n * chance + 2 * Math.sqrt(n * chance * (1 - chance));
  }

  function check(questions) {
    var notes = [], good = [], spots = [], longest = 0, longChance = 0, run = 1, bestRun = 1;
    function note(i, kind, say) { notes.push({ question: i + 1, kind: kind, say: say }); }

    questions.forEach(function (q, i) {
      if (q.choices.length < 2) return note(i, 'format', 'Has fewer than two choices.');
      if (q.keys.length !== 1) return note(i, 'key', q.keys.length ? 'Has more than one answer marked right.' : 'Has no answer marked right.');
      var key = q.keys[0], right = q.choices[key];
      good.push({ i: i, q: q, key: key, words: words(q.stem) });

      var seen = {};
      q.choices.forEach(function (c) {
        var k = c.toLowerCase().replace(/[^a-z0-9.%$]+/g, ' ').trim();
        if (seen[k]) note(i, 'same choice', 'Lists the choice "' + c + '" twice.');
        seen[k] = 1;
        if (/^(all|none|both) of (the above|these)\b/i.test(c)) note(i, 'all of the above', 'Uses "' + c + '". Spotting two right choices gives it away, and it breaks if choices are shuffled.');
      });

      var others = q.choices.filter(function (c, k) { return k !== key; });
      var longOther = Math.max.apply(null, others.map(function (c) { return c.length; }));
      if (right.length > longOther) longest++;
      longChance += 1 / q.choices.length;
      if (right.length > 1.6 * longOther && right.length - longOther > 15) note(i, 'long answer', 'The right answer is much longer than every wrong one.');

      var strong = /\b(always|never|only|every|all|none|completely)\b/i;
      if (others.length > 1 && !strong.test(right) && others.every(function (c) { return strong.test(c); })) note(i, 'strong words', 'Every wrong choice uses a word like "always" or "never", and the right one does not.');

      if (/\b(not|except|least)\b/.test(q.stem)) note(i, 'hidden not', 'Turns on a small word like "not" or "except". Put it in capitals so nobody misses it.');
    });

    good.forEach(function (g, n) {
      spots[g.key] = (spots[g.key] || 0) + 1;
      if (n) { run = good[n - 1].key === g.key ? run + 1 : 1; bestRun = Math.max(bestRun, run); }
      for (var m = 0; m < n; m++) {
        if (overlap(g.words, good[m].words) >= 0.65 && numbers(g.q.stem) === numbers(good[m].q.stem)) {
          note(g.i, 'repeat', 'Asks nearly the same thing as question ' + (good[m].i + 1) + '.');
          break;
        }
      }
    });

    var n = good.length, most = 0;
    good.forEach(function (g) { most = Math.max(most, g.q.choices.length); });
    var spread = [];
    for (var s = 0; s < most; s++) {
      var fair = good.reduce(function (t, g) { return t + (s < g.q.choices.length ? 1 / g.q.choices.length : 0); }, 0);
      spread.push({ letter: LETTERS[s], count: spots[s] || 0, flag: n > 0 && tooMany(spots[s] || 0, n, fair / n) });
    }
    return {
      questions: questions.length,
      checked: n,
      spread: spread,
      longest: { count: longest, expected: longChance, flag: n > 0 && tooMany(longest, n, longChance / n) },
      longestRun: n ? bestRun : 0,
      notes: notes.sort(function (a, b) { return a.question - b.question; })
    };
  }

  var api = { parse: parse, check: check };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.QuestionCheck = api;
})(this);
