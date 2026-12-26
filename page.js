(function () {
  'use strict';
  var out = document.getElementById('out');
  function add(parent, tag, text) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  function row(table, cells, tag) {
    var tr = add(table, 'tr');
    cells.forEach(function (c) { add(tr, tag || 'td', c); });
  }
  document.getElementById('go').addEventListener('click', function () {
    var r = window.QuestionCheck.check(window.QuestionCheck.parse(document.getElementById('text').value));
    out.textContent = '';
    if (!r.questions) { add(out, 'p', 'Paste at least one question first.'); return; }
    add(out, 'h2', 'The Whole Test');
    add(out, 'p', r.checked + ' of ' + r.questions + ' questions could be checked.');
    if (r.checked) {
      var t = add(out, 'table');
      row(t, ['Right answer at', 'Questions', ''], 'th');
      r.spread.forEach(function (s) { row(t, [s.letter, String(s.count), s.flag ? 'More than luck would give' : '']); });
      add(out, 'p', 'The right answer is the longest choice in ' + r.longest.count + ' questions. Luck would give about ' + Math.round(r.longest.expected) + '.' + (r.longest.flag ? ' A good guesser could use that.' : ''));
      add(out, 'p', 'Longest run of the same letter: ' + r.longestRun + '.');
      if (r.checked < 10) add(out, 'p', 'With fewer than 10 questions, the letter and length patterns are not judged.');
    }
    add(out, 'h2', 'Question by Question');
    if (!r.notes.length) { add(out, 'p', 'Nothing to fix.'); return; }
    var ul = add(out, 'ul');
    r.notes.forEach(function (x) { add(ul, 'li', 'Question ' + x.question + ': ' + x.say); });
  });
})();
