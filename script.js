const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const glow = document.getElementById('cursorGlow');

window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 25));
menuBtn?.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

document.addEventListener('pointermove', e => {
  if (!glow) return;
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const state = {
  base: { name: 'Burger Clássico', price: 33.90 },
  extra: { name: 'Sem extra', price: 0 }
};
const money = value => `R$ ${value.toFixed(2).replace('.', ',')}`;
function renderOrder(){
  document.getElementById('orderName').textContent = state.base.name;
  document.getElementById('baseLine').textContent = state.base.name;
  document.getElementById('extraLine').textContent = state.extra.name;
  document.getElementById('orderTotal').textContent = money(state.base.price + state.extra.price);
}
document.querySelectorAll('.choice').forEach(btn => btn.addEventListener('click', () => {
  const group = btn.dataset.group;
  document.querySelectorAll(`.choice[data-group="${group}"]`).forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  state[group] = { name: btn.dataset.name, price: Number(btn.dataset.price) };
  renderOrder();
}));

// Micro-parallax no hero — sutil para não prejudicar mobile/performance.
const heroImg = document.querySelector('.hero-image-wrap img');
window.addEventListener('scroll', () => {
  if (!heroImg || window.innerWidth < 768) return;
  const y = Math.min(window.scrollY * .05, 24);
  heroImg.style.transform = `scale(1.08) translateY(${y}px)`;
}, { passive: true });

// efeito magnético leve nos CTAs
for (const el of document.querySelectorAll('.magnetic')) {
  el.addEventListener('mousemove', e => {
    if (window.innerWidth < 768) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * .08;
    const y = (e.clientY - r.top - r.height / 2) * .12;
    el.style.transform = `translate(${x}px, ${y}px)`;
  });
  el.addEventListener('mouseleave', () => el.style.transform = '');
}
