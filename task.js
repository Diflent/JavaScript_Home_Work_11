(() => {
  const rotators = document.querySelectorAll('.rotator');
  const defaultDelay = 1000;

  function startRotator(rotator) {
    const cases = Array.from(rotator.querySelectorAll('.rotator__case'));
    if (cases.length === 0) {
      return;
    }

    const activeClass = 'rotator__case_active';
    let index = Math.max(0, cases.findIndex((item) => item.classList.contains(activeClass)));

    cases.forEach((item, itemIndex) => {
      item.classList.toggle(activeClass, itemIndex === index);
      item.style.color = item.dataset.color || '';
    });

    function scheduleNext() {
      const current = cases[index];
      const speed = Number(current.dataset.speed);
      const delay = Number.isFinite(speed) && speed > 0 ? speed : defaultDelay;

      setTimeout(() => {
        current.classList.remove(activeClass);
        index = (index + 1) % cases.length;
        cases[index].classList.add(activeClass);
        scheduleNext();
      }, delay);
    }

    if (cases.length > 1) {
      scheduleNext();
    }
  }

  rotators.forEach(startRotator);
})();
