// Copy buttons and the highlighted menu item
{
  document.querySelectorAll('[data-copy]').forEach((b) => {
    const l = b.textContent;
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        b.textContent = 'Copied';
      } catch {
        b.textContent = 'Select and copy it';
      }
      setTimeout(() => {
        b.textContent = l;
      }, 1800);
    });
  });
  const links = [...document.querySelectorAll('#nav a')],
    spy = new IntersectionObserver(
      (es) =>
        es.forEach((e) =>
          links.find((l) => l.hash === '#' + e.target.id).classList.toggle('on', e.isIntersecting),
        ),
      { rootMargin: '-45% 0px -54% 0px' },
    );
  links.forEach((l) => spy.observe(document.querySelector(l.hash)));
}
