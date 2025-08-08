document.querySelector('.menu-toggle').addEventListener('click', () => {
  document.querySelector('.main-nav').classList.toggle('active');
});
const toggleButton = document.querySelector('.toggle-menu');
const navMenu = document.querySelector('.nav-menu');
toggleButton.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});
// Scroll-to-top button
const scrollBtn = document.getElementById('scrollTopBtn');

window.onscroll = () => {
  scrollBtn.style.display = (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100)
    ? "block"
    : "none";
};

scrollBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
// Scroll-to-top functionality
const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  scrollBtn.style.display = window.scrollY > 100 ? 'block' : 'none';
});

scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    // activate correct button
    document.querySelector('.tab-btn.active')?.classList.remove('active');
    btn.classList.add('active');
    // show correct content
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
    document.getElementById(btn.dataset.target).classList.remove('hidden');
  });
});
const cards = document.querySelectorAll('.product-card');
const dots = document.querySelectorAll('.nav-dots .dot');
const carousel = document.querySelector('.product-carousel');

dots.forEach((dot, idx) => {
  dot.addEventListener('click', () => {
    carousel.scrollTo({
      left: cards[idx].offsetLeft,
      behavior: 'smooth'
    });
  });
});

carousel.addEventListener('scroll', () => {
  let index = 0;
  cards.forEach((card, idx) => {
    if (carousel.scrollLeft >= card.offsetLeft - card.offsetWidth/2) index = idx;
  });
  dots.forEach(d => d.classList.remove('active'));
  dots[index]?.classList.add('active');
});
const video = document.getElementById('heroVideo');
const playBtn = document.getElementById('playOverlay');

playBtn.addEventListener('click', () => {
  video.play();
  playBtn.style.display = 'none';
});

video.addEventListener('play', () => playBtn.style.display = 'none');

function subscribe() {
  const emailInput = document.getElementById("email");
  const email = emailInput.value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  alert("Thanks for subscribing!");
  emailInput.value = "";
}
// Scroll to Top Button
const scrollBtn = document.getElementById('scrollToTopBtn');

window.onscroll = function () {
  scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
};

scrollBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
