# <img src="img/check.svg" width="40" alt=""> Question Check

A multiple-choice test can be passed by someone who never studied, if the test gives itself away. Paste yours in and this shows you where.

It's for teachers, trainers and anyone else who writes quizzes. We wrote it because we check our own practice questions for the same things.

<img src="img/screen.png" width="760" alt="Question Check results for a 10-question sample: the right answer is at B in 7 of 10 questions, with notes on six of the questions">

## <img src="img/target.svg" width="26" alt=""> What It Finds

| What It Looks For | Why It Matters |
|---|---|
| **One letter is right too often** | Someone who picks that letter every time gets points without knowing anything. |
| **The right answer is the longest** | Writers add details to make the right answer airtight. Good guessers know that. |
| **Every wrong choice says "always" or "never"** | Test takers learn to cross those out. If all the wrong ones have it, only one is left. |
| **"All of the above"** | Spotting two right choices gives away the third. It also breaks when choices are shuffled. |
| **A small "not"** | A careful student who misses one word gets it wrong for the wrong reason. |
| **The same choice twice** | Usually a copy and paste slip. Both can be crossed out. |
| **Two questions asking the same thing** | One can answer the other, and that topic counts double. |
| **No right answer marked, or two** | Better to find out before your class does. |

## <img src="img/table.svg" width="26" alt=""> A Real Example

[sample.txt](sample.txt) is a 10-question quiz with problems left in on purpose. Here's what comes back:

| Question | What It Says |
|---:|---|
| 3 | The right answer is much longer than every wrong one. |
| 5 | Turns on a small word like "not" or "except". Put it in capitals so nobody misses it. |
| 6 | Every wrong choice uses a word like "always" or "never", and the right one does not. |
| 7 | Uses "All of the above". Spotting two right choices gives it away, and it breaks if choices are shuffled. |
| 8 | Asks nearly the same thing as question 1. |
| 9 | Lists the choice "Merge" twice. |

It also reports that the right answer is at B in **7 of 10** questions, which is more than luck would give, with 4 of the same letter in a row.

## <img src="img/play.svg" width="26" alt=""> Try It

1. Press the green **Code** button and choose **Download ZIP**.
2. Unzip it and open `index.html`.
3. Paste your questions like this, with a `*` in front of the right answer:

```text
1. What is the capital of Oregon?
A) Portland
*B) Salem
C) Eugene
D) Bend
```

Copying from a Word file or a Google Doc works if each choice is on its own line. If the letters were made by automatic numbering, check that they came along.

## <img src="img/lock.svg" width="26" alt=""> Your Test Stays With You

Nobody wants next week's final on someone else's server. The page makes no network requests beyond its own files, and it saves nothing. To check, turn off your internet and use it, or watch your browser's network panel. The page's own security rule also blocks connections.

## <img src="img/math.svg" width="26" alt=""> How It Decides

- **Letters and lengths** are only judged with 10 or more questions. A count gets flagged when it's more than two standard errors above what luck would give. Luck still sets it off sometimes: in our trial, about 1 in 10 perfectly random 40-question tests had a letter flagged. Treat it as a reason to look, not proof.
- **A much longer answer** is over 1.6 times the longest wrong choice, and at least 16 characters longer.
- **Repeats** share about two thirds of their main words. Questions with different numbers in them aren't called repeats, since that's often a second math problem.

## <img src="img/files.svg" width="26" alt=""> Use It in Your Own Code

```js
const { parse, check } = require('./questioncheck.js');

const report = check(parse(yourText));
report.notes;    // [{ question: 3, kind: 'long answer', say: '...' }, ...]
report.spread;   // [{ letter: 'A', count: 1, flag: false }, ...]
report.longest;  // { count, expected, flag }
```

## <img src="img/limit.svg" width="26" alt=""> What It Can't Do

It doesn't know your subject. It can't tell you if the marked answer is true, if a wrong choice is also right, or if a question is fair. It reads English, one right answer per question, up to eight choices. A clean report means the test doesn't give itself away in these ways, and that's all it means.

## <img src="img/table.svg" width="26" alt=""> Files

| File | What It Does |
|---|---|
| [questioncheck.js](questioncheck.js) | Reads the text and runs the checks, with nothing else to load |
| [index.html](index.html), [page.js](page.js), [style.css](style.css) | The page you open |
| [sample.txt](sample.txt) | The 10-question example |
| [test.js](test.js) | The checks on the checker: `node test.js` |

## <img src="img/flag.svg" width="26" alt=""> License and Mistakes

The code is under the [MIT License](LICENSE). If it flags something that's fine, or misses something it should catch, open an issue and paste the question.

Made by [Pass Habit](https://passhabit.com/), practice for licensing exams. The other steps our questions go through are on [How We Check Questions](https://passhabit.com/how-we-check-questions/), and the ones we got wrong are in our [corrections log](https://passhabit.com/corrections/).
