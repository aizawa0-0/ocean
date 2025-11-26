  function animateCounter(target, duration = 3000) {
    const element = document.querySelector(`#${target}`);
    const finalNumber = parseInt(element.textContent.replace(/,/g, ''));
    let start = 0;
    const increment = finalNumber / (duration / 16); // ~60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= finalNumber) {
        element.textContent = finalNumber.toLocaleString('en-US'); // 1,000
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(start).toLocaleString('en-US');
      }
    }, 16);
  }

  const counterSection = document.querySelector('.box_counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter('visitors');   // вместо 0 поставь своё число
        animateCounter('certificates');
        animateCounter('employees');
        observer.unobserve(entry.target); // чтобы крутилось только один раз
      }
    });
  }, { threshold: 0.7 }); // когда 50% блока видно

  observer.observe(counterSection);

  