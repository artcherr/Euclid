document.addEventListener('DOMContentLoaded', function () {
  const slides = document.querySelectorAll('.swiper-slide');
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach(slide => {
      slide.style.display = 'none';
    });

    slides[index].style.display = 'block';
    slides[index].classList.add('slide-animation');
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  setInterval(nextSlide, 8000); // Увеличиваем интервал для более медленного переключения
});


