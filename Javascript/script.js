const promoText = document.getElementById("promo-text");

const messages = [
    "20% OFF NYX PROFESSIONAL MAKEUP!",
    "BUY 1 GET 1 FREE ON SELECTED ITEMS!",
    "FREE DELIVERY ON ORDERS OVER $50!",
    "NEW SEASON STYLES JUST DROPPED!",
    "STUDENT DISCOUNT – EXTRA 10% OFF!",
];

let index = 0;

setInterval(() => {
    index = (index + 1) % messages.length;
    promoText.textContent = messages[index];
    promoText.style.animation = "none";
    void promoText.offsetWidth; // restart animation
    promoText.style.animation = "fadeIn 1s ease";
}, 3000);



 const items = document.querySelectorAll('.menu-item');
  const megaMenus = document.querySelectorAll('.mega-menu');

  items.forEach(item => {
    item.addEventListener('mouseenter', () => {
      const target = document.getElementById(item.dataset.menu);
      megaMenus.forEach(m => m.classList.remove('active'));
      if (target) target.classList.add('active');
    });
  });

  document.querySelector('.mega-nav').addEventListener('mouseleave', () => {
    megaMenus.forEach(m => m.classList.remove('active'));
  });