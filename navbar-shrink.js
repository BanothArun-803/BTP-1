window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.navbar');
  const body = document.body;
  if (window.scrollY > 30) {
    navbar.classList.add('shrink');
    body.classList.add('shrink-main');
  } else {
    navbar.classList.remove('shrink');
    body.classList.remove('shrink-main');
  }
});
