(function () {
  if (window.MathJax) { return; }
  window.MathJax = {
    tex: { inlineMath: [['\\(', '\\)']] },
    startup: { typeset: false }
  };
  var s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-mml-chtml.js';
  s.async = true;
  document.head.appendChild(s);
})();
function qqBoot() {
(function () {
  var QUESTIONS = [
    {
      q: 'Solve <math><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>=</mo><mn>48</mn></math> using square roots.',
      o: ['<math><mi>x</mi><mo>=</mo><mo>±</mo><mn>16</mn></math>', '<math><mi>x</mi><mo>=</mo><mn>4</mn></math>', '<math><mi>x</mi><mo>=</mo><mo>±</mo><mn>4</mn></math>', '<math><mi>x</mi><mo>=</mo><mo>±</mo><mn>12</mn></math>'],
      a: 2,
      e: 'Divide both sides by 3 to get <math><msup><mi>x</mi><mn>2</mn></msup><mo>=</mo><mn>16</mn></math>, then take both square roots: <math><mi>x</mi><mo>=</mo><mo>±</mo><mn>4</mn></math>.'
    },
    {
      q: 'What is the discriminant of <math><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>3</mn><mi>x</mi><mo>−</mo><mn>5</mn><mo>=</mo><mn>0</mn></math>?',
      o: ['<math><mn>49</mn></math>', '<math><mo>−</mo><mn>31</mn></math>', '<math><mn>7</mn></math>', '<math><mn>31</mn></math>'],
      a: 0,
      e: 'Use <math><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi><mo>=</mo><msup><mn>3</mn><mn>2</mn></msup><mo>−</mo><mn>4</mn><mrow><mo>(</mo><mn>2</mn><mo>)</mo></mrow><mrow><mo>(</mo><mo>−</mo><mn>5</mn><mo>)</mo></mrow><mo>=</mo><mn>9</mn><mo>+</mo><mn>40</mn><mo>=</mo><mn>49</mn></math>. It is positive, so there are two real solutions.'
    },
    {
      q: 'What is the vertex of the parabola <math><mi>y</mi><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>8</mn><mi>x</mi><mo>+</mo><mn>3</mn></math>?',
      o: ['<math><mrow><mo>(</mo><mo>−</mo><mn>4</mn><mo>,</mo><mo>−</mo><mn>13</mn><mo>)</mo></mrow></math>', '<math><mrow><mo>(</mo><mn>4</mn><mo>,</mo><mo>−</mo><mn>13</mn><mo>)</mo></mrow></math>', '<math><mrow><mo>(</mo><mn>4</mn><mo>,</mo><mn>13</mn><mo>)</mo></mrow></math>', '<math><mrow><mo>(</mo><mn>8</mn><mo>,</mo><mn>3</mn><mo>)</mo></mrow></math>'],
      a: 1,
      e: 'The <math><mi>x</mi></math>-coordinate is <math><mfrac><mrow><mo>−</mo><mi>b</mi></mrow><mrow><mn>2</mn><mi>a</mi></mrow></mfrac><mo>=</mo><mn>4</mn></math>. Then <math><mi>y</mi><mo>=</mo><mn>16</mn><mo>−</mo><mn>32</mn><mo>+</mo><mn>3</mn><mo>=</mo><mo>−</mo><mn>13</mn></math>.'
    },
    {
      q: 'Use the quadratic formula to solve <math><mn>2</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>3</mn><mi>x</mi><mo>−</mo><mn>2</mn><mo>=</mo><mn>0</mn></math>.',
      o: ['<math><mi>x</mi><mo>=</mo><mo>−</mo><mn>2</mn><mtext> or </mtext><mi>x</mi><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>', '<math><mi>x</mi><mo>=</mo><mn>2</mn><mtext> or </mtext><mi>x</mi><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>', '<math><mi>x</mi><mo>=</mo><mn>2</mn><mtext> or </mtext><mi>x</mi><mo>=</mo><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>', '<math><mi>x</mi><mo>=</mo><mo>−</mo><mn>2</mn><mtext> or </mtext><mi>x</mi><mo>=</mo><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>'],
      a: 2,
      e: 'The discriminant is <math><mn>9</mn><mo>+</mo><mn>16</mn><mo>=</mo><mn>25</mn></math>, so <math><mi>x</mi><mo>=</mo><mfrac><mrow><mn>3</mn><mo>±</mo><mn>5</mn></mrow><mrow><mn>4</mn></mrow></mfrac></math>, which gives <math><mn>2</mn></math> and <math><mo>−</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mn>2</mn></mrow></mfrac></math>.'
    },
    {
      q: 'Complete the square for <math><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>10</mn><mi>x</mi><mo>+</mo><mn>7</mn><mo>=</mo><mn>0</mn></math>. Which equation results?',
      o: ['<math><msup><mrow><mo>(</mo><mi>x</mi><mo>+</mo><mn>5</mn><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>18</mn></math>', '<math><msup><mrow><mo>(</mo><mi>x</mi><mo>+</mo><mn>5</mn><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>32</mn></math>', '<math><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mn>5</mn><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>18</mn></math>', '<math><msup><mrow><mo>(</mo><mi>x</mi><mo>+</mo><mn>10</mn><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>93</mn></math>'],
      a: 0,
      e: 'Move the 7 over: <math><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>10</mn><mi>x</mi><mo>=</mo><mo>−</mo><mn>7</mn></math>. Add <math><msup><mrow><mo>(</mo><mfrac><mrow><mn>10</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>25</mn></math> to both sides: <math><msup><mrow><mo>(</mo><mi>x</mi><mo>+</mo><mn>5</mn><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>18</mn></math>.'
    },
    {
      q: 'For <math><mn>3</mn><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>12</mn><mi>x</mi><mo>+</mo><mn>5</mn><mo>=</mo><mn>0</mn></math>, what are the sum and product of the roots?',
      o: ['Sum = <math><mo>−</mo><mn>4</mn></math>, product = <math><mfrac><mrow><mn>5</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>', 'Sum = <math><mn>4</mn></math>, product = <math><mo>−</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>', 'Sum = <math><mn>12</mn></math>, product = <math><mn>5</mn></math>', 'Sum = <math><mn>4</mn></math>, product = <math><mfrac><mrow><mn>5</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>'],
      a: 3,
      e: 'The sum is <math><mo>−</mo><mfrac><mrow><mi>b</mi></mrow><mrow><mi>a</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>12</mn></mrow><mrow><mn>3</mn></mrow></mfrac><mo>=</mo><mn>4</mn></math> and the product is <math><mfrac><mrow><mi>c</mi></mrow><mrow><mi>a</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>5</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math>.'
    },
    {
      q: 'Solve <math><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi><mo>−</mo><mn>15</mn><mo>=</mo><mn>0</mn></math> by factoring.',
      o: ['<math><mi>x</mi><mo>=</mo><mn>5</mn><mtext> or </mtext><mi>x</mi><mo>=</mo><mo>−</mo><mn>3</mn></math>', '<math><mi>x</mi><mo>=</mo><mo>−</mo><mn>5</mn><mtext> or </mtext><mi>x</mi><mo>=</mo><mo>−</mo><mn>3</mn></math>', '<math><mi>x</mi><mo>=</mo><mo>−</mo><mn>5</mn><mtext> or </mtext><mi>x</mi><mo>=</mo><mn>3</mn></math>', '<math><mi>x</mi><mo>=</mo><mn>5</mn><mtext> or </mtext><mi>x</mi><mo>=</mo><mn>3</mn></math>'],
      a: 2,
      e: 'Find two numbers that multiply to −15 and add to 2: that is 5 and −3. So <math><mrow><mo>(</mo><mi>x</mi><mo>+</mo><mn>5</mn><mo>)</mo></mrow><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mn>3</mn><mo>)</mo></mrow><mo>=</mo><mn>0</mn></math>.'
    },
    {
      q: 'Which equation has <strong>no real solutions</strong>?',
      o: ['<math><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>x</mi><mo>+</mo><mn>4</mn><mo>=</mo><mn>0</mn></math>', '<math><msup><mi>x</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>x</mi><mo>−</mo><mn>5</mn><mo>=</mo><mn>0</mn></math>', '<math><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>x</mi><mo>−</mo><mn>6</mn><mo>=</mo><mn>0</mn></math>', '<math><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>4</mn><mi>x</mi><mo>+</mo><mn>5</mn><mo>=</mo><mn>0</mn></math>'],
      a: 3,
      e: 'For <math><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>4</mn><mi>x</mi><mo>+</mo><mn>5</mn></math>, the discriminant is <math><mn>16</mn><mo>−</mo><mn>20</mn><mo>=</mo><mo>−</mo><mn>4</mn></math>, which is negative. The others have discriminants of 0, 36 and 25.'
    },
    {
      q: 'A rectangle is 3 cm longer than it is wide, and its area is 40 square centimeters. What is the width?',
      o: ['8 cm', '4 cm', '5 cm', '10 cm'],
      a: 2,
      e: 'Let the width be <math><mi>w</mi></math>. Then <math><mi>w</mi><mrow><mo>(</mo><mi>w</mi><mo>+</mo><mn>3</mn><mo>)</mo></mrow><mo>=</mo><mn>40</mn></math>, so <math><msup><mi>w</mi><mn>2</mn></msup><mo>+</mo><mn>3</mn><mi>w</mi><mo>−</mo><mn>40</mn><mo>=</mo><mn>0</mn></math> and <math><mrow><mo>(</mo><mi>w</mi><mo>+</mo><mn>8</mn><mo>)</mo></mrow><mrow><mo>(</mo><mi>w</mi><mo>−</mo><mn>5</mn><mo>)</mo></mrow><mo>=</mo><mn>0</mn></math>. Width can\'t be negative, so <math><mi>w</mi><mo>=</mo><mn>5</mn></math>.'
    },
    {
      q: 'Solve <math><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>x</mi><mo>+</mo><mn>5</mn><mo>=</mo><mn>0</mn></math> for complex solutions. Use <math><msup><mi>i</mi><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>1</mn></math>.',
      o: ['<math><mi>x</mi><mo>=</mo><mn>1</mn><mo>±</mo><mn>2</mn><mi>i</mi></math>', '<math><mi>x</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>±</mo><mn>4</mn><mi>i</mi></math>', '<math><mi>x</mi><mo>=</mo><mo>−</mo><mn>2</mn><mo>±</mo><mi>i</mi></math>', '<math><mi>x</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>±</mo><mn>2</mn><mi>i</mi></math>'],
      a: 3,
      e: 'Completing the square gives <math><msup><mrow><mo>(</mo><mi>x</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mo>−</mo><mn>4</mn></math>, so <math><mi>x</mi><mo>+</mo><mn>1</mn><mo>=</mo><mo>±</mo><mn>2</mn><mi>i</mi></math> and <math><mi>x</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>±</mo><mn>2</mn><mi>i</mi></math>.'
    }
  ];
  var LETTERS = ['A', 'B', 'C', 'D'];
  var root = document.getElementById('quad-quiz');
  if (!root) return;
  var index = 0, answers = [];
  function score() { return answers.filter(function (a) { if (a) { return a.right; } return false; }).length; }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function render() {
    root.className = 'qq';
    root.innerHTML = '';
    if (index >= QUESTIONS.length) return renderResults();
    var item = QUESTIONS[index];
    var meta = el('div', 'qq-meta');
    meta.appendChild(el('span', null, 'Question ' + (index + 1) + ' of ' + QUESTIONS.length));
    var bar = el('div', 'qq-bar');
    var fill = el('div');
    bar.appendChild(fill);
    meta.appendChild(bar);
    root.appendChild(meta);
    var done = answers.filter(Boolean).length;
    requestAnimationFrame(function () { fill.style.width = (done / QUESTIONS.length * 100) + '%'; });
    var q = el('h2', 'qq-q', item.q);
    q.setAttribute('tabindex', '-1');
    root.appendChild(q);
    var list = el('ul', 'qq-opts');
    var buttons = item.o.map(function (html, i) {
      var li = el('li');
      var b = el('button', 'qq-opt');
      b.type = 'button';
      b.innerHTML = '<span class="qq-badge" aria-hidden="true">' + LETTERS[i] + '</span><span><span class="qq-sr">Option ' + LETTERS[i] + ': </span>' + html + '</span>';
      b.addEventListener('click', function () { choose(i); });
      li.appendChild(b);
      list.appendChild(li);
      return b;
    });
    root.appendChild(list);
    var live = el('div');
    live.setAttribute('aria-live', 'polite');
    root.appendChild(live);
    var actions = el('div', 'qq-actions');
    if (index > 0) {
      var prev = el('button', 'qq-btn ghost', 'Previous question');
      prev.type = 'button';
      prev.addEventListener('click', function () { index--; render(); focusQuestion(); });
      actions.appendChild(prev);
    }
    root.appendChild(actions);
    function showAnswer(i, focusNext) {
      var right = i === item.a;
      buttons.forEach(function (b, k) {
        b.disabled = true;
        if (k === item.a) { b.classList.add('is-correct'); b.querySelector('.qq-badge').textContent = '✓'; }
        else if (k === i) { b.classList.add('is-wrong'); b.querySelector('.qq-badge').textContent = '✕'; }
        else b.classList.add('is-dim');
        var note = k === item.a ? (k === i ? ' Your answer, correct.' : ' Correct answer.') : (k === i ? ' Your answer, incorrect.' : '');
        if (note) { b.lastChild.appendChild(el('span', 'qq-sr', note)); }
      });
      live.appendChild(el('div', 'qq-fb ' + (right ? 'good' : 'bad'),
        '<strong>' + (right ? 'Correct!' : 'Not quite.') + '</strong>' + item.e));
      var next = el('button', 'qq-btn next', index === QUESTIONS.length - 1 ? 'See results' : 'Next question');
      next.type = 'button';
      next.addEventListener('click', function () { index++; render(); focusQuestion(); });
      actions.appendChild(next);
      if (focusNext) next.focus();
      typeset();
    }
    function choose(i) {
      if (answers[index]) return;
      answers[index] = { picked: i, right: i === item.a };
      fill.style.width = (answers.filter(Boolean).length / QUESTIONS.length * 100) + '%';
      showAnswer(i, true);
    }
    if (answers[index]) showAnswer(answers[index].picked, false);
    typeset();
  }
  function typeset() {
    if (window.MathJax && window.MathJax.typesetPromise) {
      window.MathJax.typesetPromise([root]).catch(function () {});
    }
  }

  function focusQuestion() {
    var t = root.querySelector('.qq-q');
    if (t) t.focus({ preventScroll: true });
  }
  function renderResults() {
    var total = QUESTIONS.length, s = score();
    var pct = Math.round(s / total * 100);
    var msg = pct === 100 ? 'Perfect score. You have quadratics down.'
            : pct >= 80 ? 'Great work. Just a few details to tidy up.'
            : pct >= 60 ? 'Solid start. Review the questions you missed below.'
            : 'Keep practicing. Check the explanations and try again.';
    var meta = el('div', 'qq-meta');
    meta.appendChild(el('span', null, 'Quiz complete'));
    var bar = el('div', 'qq-bar');
    var fill = el('div'); fill.style.width = '100%';
    bar.appendChild(fill); meta.appendChild(bar);
    root.appendChild(meta);
    var h = el('h2', 'qq-q', 'Your score');
    h.setAttribute('tabindex', '-1');
    root.appendChild(h);
    root.appendChild(el('p', 'qq-score', s + ' / ' + total + ' <span style="font-size:.45em;font-weight:700;color:#6b6590">(' + pct + '%)</span>'));
    root.appendChild(el('p', 'qq-msg', msg));
    var list = el('ul', 'qq-review');
    QUESTIONS.forEach(function (item, i) {
      var a = answers[i] || { right: false };
      var li = el('li');
      li.innerHTML = '<span class="dot ' + (a.right ? 'ok' : 'no') + '" aria-hidden="true">' + (a.right ? '✓' : '✕') + '</span>' +
        '<span><span style="position:absolute;left:-9999px">' + (a.right ? 'Correct: ' : 'Incorrect: ') + '</span>' + item.q + '</span>';
      list.appendChild(li);
    });
    root.appendChild(list);
    var actions = el('div', 'qq-actions');
    var prev = el('button', 'qq-btn ghost', 'Previous question');
    prev.type = 'button';
    prev.addEventListener('click', function () { index = QUESTIONS.length - 1; render(); focusQuestion(); });
    var again = el('button', 'qq-btn', 'Try again');
    again.type = 'button';
    again.addEventListener('click', function () { index = 0; answers = []; render(); focusQuestion(); });
    actions.appendChild(prev);
    actions.appendChild(again);
    root.appendChild(actions);
    h.focus({ preventScroll: true });
    typeset();
  }
  render();
})();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', qqBoot);
} else {
  qqBoot();
}
