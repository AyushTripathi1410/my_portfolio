// Candidate Data Transformer demo: groups records with Union-Find
{
  const R = [
    ['Priya Sharma', 'Hiring system', 'priya@mail.test'],
    ['Priya Sharmaa', 'CSV', '555-0142'],
    ['P. Sharma', 'Resume', '555-0142'],
    ['Sara Khan', 'Hiring system', 'sara@mail.test'],
    ['S. Khan', 'Resume', 'sara@mail.test'],
    ['Tara Khanna', 'CSV', 'tara@mail.test'],
    ['Rohan Mehta', 'CSV', '555-0178'],
    ['Rohaan Mehta', 'Call notes', 'rohan@mail.test'],
  ];
  const el = R.map((r) => {
    const d = document.createElement('div');
    d.className = 'rec';
    d.innerHTML = `<b>${r[0]}</b>${r[1]}, ${r[2]}`;
    return d;
  });
  const sim = (a, b) => {
    let p = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const q = [i];
      for (let j = 1; j <= b.length; j++)
        q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
      p = q;
    }
    return 100 * (1 - p[b.length] / Math.max(a.length, b.length));
  };
  let key = '';
  const merge = () => {
    const t = +$('cut').value,
      up = R.map((_, i) => i),
      find = (x) => (up[x] === x ? x : (up[x] = find(up[x])));
    R.forEach((a, i) =>
      R.forEach((b, j) => {
        if (j > i && (a[2] === b[2] || sim(a[0], b[0]) >= t)) {
          const x = find(i),
            y = find(j);
          up[Math.max(x, y)] = Math.min(x, y);
        }
      }),
    );
    $('pct').textContent = t + '%';
    const roots = [...new Set(R.map((_, i) => find(i)))],
      now = R.map((_, i) => find(i)).join();
    if (now === key) return;
    const first = key === '';
    key = now;
    const old = first ? [] : el.map((e) => e.getBoundingClientRect()),
      box = $('people');
    box.textContent = '';
    roots.forEach((r, n) => {
      const d = document.createElement('div');
      d.className = 'per';
      d.innerHTML = `<p>Person ${n + 1}</p>`;
      el.forEach((e, i) => {
        if (find(i) === r) d.append(e);
      });
      box.append(d);
    });
    if (!first && !calm)
      el.forEach((e, i) => {
        const b = e.getBoundingClientRect(),
          x = old[i].left - b.left,
          y = old[i].top - b.top;
        if (x || y)
          e.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], {
            duration: 420,
            easing: 'cubic-bezier(.2,.8,.2,1)',
          });
      });
    const n = roots.length;
    $('say').textContent =
      `${n} people found. ` +
      (n < 4
        ? 'Too loose: Sara and Tara are different people.'
        : n > 4
          ? 'Too strict: small typos now split one person in two.'
          : 'Just right. Typos are joined and different people stay apart.');
  };
  $('cut').addEventListener('input', merge);
  merge();
}
