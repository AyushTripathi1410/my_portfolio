// Tabs inside the projects and the work section
{
  document.querySelectorAll('.tabset').forEach((box, n) => {
    const tabs = [...box.querySelectorAll('.tabs button')],
      panes = [...box.querySelectorAll('.pane')];
    const show = (k) => {
      tabs.forEach((t, i) => {
        t.setAttribute('aria-selected', i === k);
        t.tabIndex = i === k ? 0 : -1;
      });
      panes.forEach((p, i) => (p.hidden = i !== k));
    };
    tabs.forEach((t, i) => {
      t.id = `t${n}-${i}`;
      t.setAttribute('role', 'tab');
      t.setAttribute('aria-controls', `p${n}-${i}`);
      panes[i].id = `p${n}-${i}`;
      panes[i].setAttribute('role', 'tabpanel');
      panes[i].setAttribute('aria-labelledby', t.id);
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', (e) => {
        const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (s) {
          const k = (i + s + tabs.length) % tabs.length;
          show(k);
          tabs[k].focus();
        }
      });
    });
    show(0);
  });
}
