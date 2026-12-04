const menuBtn = document.getElementById('menu-btn');
const dropdownNav = document.getElementById('dropdown-nav');

menuBtn.addEventListener('click', () => {
  dropdownNav.classList.toggle('active');

  if (dropdownNav.classList.contains('active')) {
    menuBtn.classList.replace('fa-bars', 'fa-xmark');
  } else {
    menuBtn.classList.replace('fa-xmark', 'fa-bars');
  }
});

dropdownNav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    dropdownNav.classList.remove('active');
    menuBtn.classList.replace('fa-xmark', 'fa-bars');
  });
});
