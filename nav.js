const sections = [...document.querySelectorAll('article section')];
const links = [...document.querySelectorAll('.toc a')];
function highlight() {
  const last = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3;
  const index = last ? sections.length - 1 : Math.max(0, sections.filter(s => s.getBoundingClientRect().top <= 115).length - 1);
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlight, {passive:true});
window.addEventListener('resize', highlight);
window.addEventListener('pageshow', highlight);
document.querySelectorAll('details a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('details').open = false;
}));
document.querySelectorAll('.langs a').forEach(link => link.addEventListener('click', () => {
  link.hash = location.hash;
}));
highlight();
