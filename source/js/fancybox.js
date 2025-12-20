document.querySelectorAll('.entry').forEach((entry, i) => {
  const group = `gallery-${i}`;

  entry.querySelectorAll('img').forEach(img => {
    if (img.classList.contains('nofancybox')) return;

    const alt = img.alt || '';

    if (alt) {
      img.dataset.caption = alt;
    }

    const a = document.createElement('a');
    a.href = img.src;
    a.dataset.fancybox = group;
    a.dataset.caption = alt;

    img.parentNode.insertBefore(a, img);
    a.appendChild(img);
  });
});

Fancybox.bind('[data-fancybox]');