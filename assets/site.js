(() => {
  const root = document.documentElement;
  const controls = document.querySelectorAll('[data-text-size]');
  const announcement = document.getElementById('text-size-announcement');
  const year = document.querySelector('[data-year]');
  const sizes = [100, 112, 125, 140];
  const storageKey = 'openByDefaultTextScale';

  if (year) year.textContent = String(new Date().getFullYear());
  if (!controls.length) return;

  let currentSize = 100;
  try {
    const saved = Number(window.localStorage.getItem(storageKey));
    if (sizes.includes(saved)) currentSize = saved;
  } catch (_) {
    // The site remains usable if browser storage is unavailable.
  }

  const applySize = (announce = false) => {
    root.style.fontSize = `${currentSize}%`;
    controls.forEach((button) => {
      const direction = button.dataset.textSize;
      button.disabled = (direction === 'down' && currentSize === sizes[0]) ||
        (direction === 'up' && currentSize === sizes[sizes.length - 1]);
    });
    if (announce && announcement) {
      announcement.textContent = `Text size set to ${currentSize} percent.`;
    }
    try {
      window.localStorage.setItem(storageKey, String(currentSize));
    } catch (_) {
      // The preference applies to this page even without storage.
    }
  };

  controls.forEach((button) => {
    button.addEventListener('click', () => {
      const index = sizes.indexOf(currentSize);
      const nextIndex = button.dataset.textSize === 'up'
        ? Math.min(index + 1, sizes.length - 1)
        : Math.max(index - 1, 0);
      currentSize = sizes[nextIndex];
      applySize(true);
    });
  });

  applySize(false);
})();
