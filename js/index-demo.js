// Car Rental demo: compares a full scan with a compound index
{
  const cities = ['Delhi', 'Mumbai', 'Bangalore'],
    kinds = ['SUV', 'Sedan', 'Hatchback', 'Electric'];
  let ci = 0,
    ki = 0,
    useIdx = false,
    start = 0,
    run = 0,
    sd = 7;
  const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647,
    cars = Array.from({ length: 600 }, () => [Math.floor(rnd() * 3), Math.floor(rnd() * 4)]);
  $('city').innerHTML = cities.map((c) => `<button>${c}</button>`).join('');
  $('kind').innerHTML = kinds.map((c) => `<button>${c}</button>`).join('');
  const dc = $('dots'),
    dg = dc.getContext('2d');
  let DW = 0;
  const dots = (k) => {
    if (DW < 40) return;
    const cols = Math.round(Math.sqrt((600 * (DW - 20)) / 170)),
      rows = Math.ceil(600 / cols),
      sx = (DW - 20) / cols,
      sy = (190 - 20) / rows,
      r = Math.min(sx, sy) * 0.33;
    dg.clearRect(0, 0, DW, 190);
    cars.forEach((c, i) => {
      const m = c[0] === ci && c[1] === ki,
        on = useIdx ? m && k >= 0.5 : i < k * 600;
      dg.fillStyle = on ? (m ? '#ffd978' : '#7c6aa3') : '#3a2c56';
      dg.beginPath();
      dg.arc(
        10 + sx * ((i % cols) + 0.5),
        10 + sy * (Math.floor(i / cols) + 0.5),
        on && m ? r * 1.35 : r,
        0,
        7,
      );
      dg.fill();
    });
  };
  const find = () => {
    press($('city'), ci);
    press($('kind'), ki);
    press($('idx'), useIdx ? 1 : 0);
    const m = cars.filter((c) => c[0] === ci && c[1] === ki).length,
      me = ++run;
    $('cost').textContent = `Checked ${useIdx ? m : 600} records to find ${m} cars.`;
    if (calm) {
      dots(1);
      return;
    }
    start = performance.now();
    const f = (n) => {
      if (me !== run) return;
      const k = Math.min(1, (n - start) / (useIdx ? 160 : 1100));
      dots(k);
      if (k < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };
  [...$('city').children].forEach((b, i) =>
    b.addEventListener('click', () => {
      ci = i;
      find();
    }),
  );
  [...$('kind').children].forEach((b, i) =>
    b.addEventListener('click', () => {
      ki = i;
      find();
    }),
  );
  [...$('idx').children].forEach((b, i) =>
    b.addEventListener('click', () => {
      useIdx = !!i;
      find();
    }),
  );
  const ro2 = new ResizeObserver(() => {
    const d = Math.min(2, devicePixelRatio || 1);
    DW = dc.clientWidth;
    dc.width = DW * d;
    dc.height = 190 * d;
    dg.setTransform(d, 0, 0, d, 0, 0);
    dots(1);
  });
  ro2.observe(dc);
  find();
}
