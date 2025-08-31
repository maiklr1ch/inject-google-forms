window.addEventListener('load', () => {
  const entries = document.querySelectorAll('.Qr7Oae');
  entries.forEach(e => {
    const fName = e.querySelector('.M7eMe')?.innerHTML.toLowerCase();
    console.log(fName);
    if (fName?.includes('операційні'))
      e.querySelector('[data-value*="Супрун" i]')?.click();
    if (fName?.includes('методи'))
      e.querySelector('[data-value*="Голуб" i]')?.click();
    if (fName?.includes('моделювання'))
      e.querySelector('[data-value*="Васін" i]')?.click();
    if (fName?.includes('розподілені'))
      e.querySelector('[data-value*="Бандура" i]')?.click();
    if (fName?.includes('ооп'))
      e.querySelector('[data-value*="Галкін" i]')?.click();
    if (fName?.includes('прізвище')) {
      const inp = e.querySelector('input');
      if (inp) {
        const data = fName?.includes('ім') ? "Тимченко Данило" : "Тимченко";
        inp.value = data;
        e.querySelector('.rFrNMe')?.classList.add('CDELXb');
        setTimeout(() => inp.focus(), 500);
      }
    }
  });
});

window.addEventListener('keydown', (e) => {
  if (e.code === "ShiftRight")
    document.querySelector('[aria-label*="Submit"]')?.click();
});