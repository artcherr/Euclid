let burger = document.querySelector('.burger');
let menu = document.querySelector('.burger-list');
let menuItem = document.querySelectorAll('.burger-list__link');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  menu.classList.toggle('active');
})

menuItem.forEach(function (menuItem) {
  menuItem.addEventListener('click', function () {
    burger.classList.toggle('active');
    menu.classList.toggle('active');
  })
})
