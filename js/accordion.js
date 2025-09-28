document.addEventListener("DOMContentLoaded", function() {
  const faqItems = document.querySelectorAll(".faq-list__item");

  faqItems.forEach(item => {
    const toggleButton = item.querySelector(".faq-toggle");
    const content = item.querySelector(".faq-content");
    const icon = item.querySelector(".icon");

    toggleButton.addEventListener("click", function() {
      const expanded = this.getAttribute("aria-expanded") === "true" || false;

      // Изменяем состояние кнопки
      this.setAttribute("aria-expanded", !expanded);

      // Показываем или скрываем содержимое
      content.classList.toggle("active");

      // Поворачиваем иконку при активации / деактивации
      icon.classList.toggle("active");

      // Прокручиваем к началу активного элемента
      if (!expanded) {
        const yOffset = -100; // Высота заголовка (может потребоваться коррекция)
        const y = item.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });
});

