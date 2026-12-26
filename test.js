// Run with: node test.js
var assert = require('assert');
var fs = require('fs');
var path = require('path');
var Q = require('./questioncheck.js');

var r = Q.check(Q.parse(fs.readFileSync(path.join(__dirname, 'sample.txt'), 'utf8')));
function has(n, kind) { return r.notes.some(function (x) { return x.question === n && x.kind === kind; }); }
assert.strictEqual(r.checked, 10);
assert(has(3, 'long answer') && has(5, 'hidden not') && has(6, 'strong words'));
assert(has(7, 'all of the above') && has(8, 'repeat') && has(9, 'same choice'));
assert.strictEqual(r.notes.length, 6, 'the clean questions get no notes');
assert.strictEqual(r.spread[1].count, 7);
assert(r.spread[1].flag, '7 of 10 answers at B is flagged');

var bad = Q.check(Q.parse('1. No key here?\nA) One\nB) Two\n\n2. Two keys?\n*A) One\n*B) Two'));
assert.deepStrictEqual(bad.notes.map(function (x) { return x.kind; }), ['key', 'key']);
assert.strictEqual(Q.check(Q.parse('')).questions, 0);

// Same wording with different numbers is two questions, not a repeat
var nums = Q.check(Q.parse('1. What is 12 percent of 50 dollars?\n*A) 6\nB) 5\n\n2. What is 30 percent of 50 dollars?\nA) 6\n*B) 15'));
assert(!nums.notes.some(function (x) { return x.kind === 'repeat'; }));
// A choice or a question that wraps onto a second line stays in one piece
var wrap = Q.parse('1. Which city is the\ncapital of Oregon?\r\nA. Portland, the\n   biggest city\n*B. Salem\n2. Next one?\nA. Yes\n*B. No');
assert.strictEqual(wrap.length, 2);
assert.strictEqual(wrap[0].stem, 'Which city is the capital of Oregon?');
assert.strictEqual(wrap[0].choices[0], 'Portland, the biggest city');
assert.deepStrictEqual(wrap[0].keys, [1]);
console.log('All checks passed');
