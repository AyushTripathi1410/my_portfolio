// Car Rental demo: what happens when two bookings for one car are approved at the same moment
{
  const stories = [
    {
      steps: [
        ["Asha's request", 'Car is free', 0],
        ["Rohan's request", 'Car is free', 0],
        ["Asha's request", 'Approved', 0],
        ["Rohan's request", 'Approved', 1],
      ],
      ok: false,
      title: 'Two people, one car',
      text: 'Both requests checked the car before either one saved, so both went through.',
    },
    {
      steps: [
        ["Asha's request", 'Takes the car', 0],
        ["Rohan's request", 'Car not available', 1],
        ["Asha's request", 'Approved', 0],
      ],
      ok: true,
      title: 'Only one booking goes through',
      text: 'Checking and taking the car happen as one database step, so the second request finds it gone.',
    },
  ];
  let mode = 0;
  let job = 0;
  const play = (animate) => {
    const mine = ++job;
    const { steps, ok, title, text } = stories[mode];
    $('steps').textContent = '';
    $('outcome').textContent = '';
    const next = (k) => {
      if (mine !== job) return;
      if (k === steps.length) {
        const h = document.createElement('h5');
        const p = document.createElement('p');
        h.textContent = title;
        h.className = ok ? 'good' : 'bad';
        p.textContent = text;
        $('outcome').append(h, p);
        return;
      }
      const li = document.createElement('li');
      const who = document.createElement('span');
      const what = document.createElement('b');
      who.textContent = steps[k][0];
      what.textContent = steps[k][1];
      what.className = steps[k][2] ? 'bad' : 'good';
      li.append(who, what);
      $('steps').append(li);
      if (calm || !animate) next(k + 1);
      else setTimeout(next, 550, k + 1);
    };
    next(0);
  };
  [...$('how').children].forEach((b, i) =>
    b.addEventListener('click', () => {
      mode = i;
      press($('how'), i);
      play(true);
    }),
  );
  $('both').addEventListener('click', () => play(true));
  play(false);
}
