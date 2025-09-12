// ===== Mobile nav toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
if (hamburger && navMenu){
  hamburger.addEventListener('click', ()=> navMenu.classList.toggle('show'));
}

// ===== Theme toggle (persist)
const themeToggle = document.getElementById('themeToggle');
const applyTheme = (t)=> document.body.classList.toggle('dark', t === 'dark');
const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark':'light');
applyTheme(savedTheme);
if (themeToggle){
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
  themeToggle.addEventListener('click', ()=>{
    const now = document.body.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(now);
    themeToggle.textContent = now === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('theme', now);
  });
}

// ===== Smooth scroll for same-page links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href');
    if (id.length > 1 && document.querySelector(id)){
      e.preventDefault();
      document.querySelector(id).scrollIntoView({behavior:'smooth'});
      navMenu?.classList.remove('show');
    }
  });
});

// ===== Contact form (fake submit)
const contactForm = document.getElementById('contactForm');
if (contactForm){
  const status = document.getElementById('contactStatus');
  contactForm.addEventListener('submit', e=>{
    e.preventDefault();
    status.textContent = '✅ Message sent! We will contact you soon.';
    contactForm.reset();
  });
}

// ===== Scroll reveal
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if (en.isIntersecting){
      en.target.classList.add('visible');
      io.unobserve(en.target);
    }
  });
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=> io.observe(el));

// ===== Enroll form: prefill from query (?course=&price=)
(function(){
  const params = new URLSearchParams(location.search);
  const courseInput = document.getElementById('courseName');
  const priceInput  = document.getElementById('coursePrice');
  if (courseInput){
    courseInput.value = params.get('course') || '';
  }
  if (priceInput){
    priceInput.value = params.get('price') || '';
  }
})();

// ===== Payment page demo: show amount & “success”
(function(){
  const payAmount = document.getElementById('payAmount');
  const successWrap = document.getElementById('paySuccess');
  const payForm = document.getElementById('paymentForm');
  if (payAmount){
    const p = new URLSearchParams(location.search);
    const price = p.get('price') || '0';
    const course = p.get('course') || 'Selected Course';
    payAmount.textContent = `Amount: ₹${price} — ${course}`;
  }
  if (payForm && successWrap){
    payForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      payForm.style.display = 'none';
      successWrap.style.display = 'block';
    });
  }
})();

// ===== Hero parallax & fade-in overlay
const heroImg = document.querySelector('.hero-img');
const heroOverlay = document.querySelector('.hero-overlay');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Parallax: image moves slower than scroll
  if(heroImg){
    heroImg.style.transform = `translateY(${scrollY * 0.3}px)`;
  }

  // Fade-in overlay
  if(heroOverlay){
    const heroBottom = heroOverlay.getBoundingClientRect().top + 100;
    const windowHeight = window.innerHeight;
    if(heroBottom < windowHeight){
      heroOverlay.classList.add('visible');
    }
  }
});