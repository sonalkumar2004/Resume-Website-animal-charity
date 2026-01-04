// ==========================
// Wait for DOM to load
// ==========================
document.addEventListener('DOMContentLoaded', () => {

  // --------------------------
  // Smooth Scroll for Navbar & Buttons
  // --------------------------
  const scrollLinks = document.querySelectorAll('a[href^="#"]');
  const headerHeight = document.querySelector('header').offsetHeight;

  scrollLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if(target){
        window.scrollTo({
          top: target.offsetTop - headerHeight,
          behavior: 'smooth'
        });
      }
    });
  });

  // --------------------------
  // Scroll Reveal Sections
  // --------------------------
  const sections = document.querySelectorAll('section');

  const revealOnScroll = entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('reveal');
        entry.target.classList.remove('hidden');
      }
    });
  };

  const observer = new IntersectionObserver(revealOnScroll, {
    threshold: 0.2
  });

  sections.forEach(section => {
    section.classList.add('hidden');
    observer.observe(section);
  });

 
  // --------------------------
  // Donate Button Interaction
  // --------------------------
  const donateButtons = document.querySelectorAll('#donate .card button');
  donateButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const amount = btn.parentElement.querySelector('h3').textContent;
      alert(`Thank you for your donation of ${amount}! ❤️`);
    });
  });

});
