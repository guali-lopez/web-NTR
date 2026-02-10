// Exemple d’animació X dinàmica amb scroll
const img = document.querySelector('.slide');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const windowH = window.innerHeight;

  let newX = 50 + (scrollY / windowH) * 50; // de 50px a 100px
  img.style.transform = `translateX(${newX}px) translateY(-13px)`;
});
