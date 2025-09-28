document.addEventListener('DOMContentLoaded', function () {
  const tabs = document.querySelectorAll('[data-tab]');
  const tabContents = document.querySelectorAll('[data-tab-content]');

  tabs.forEach(tab => {
    tab.addEventListener('click', function () {
      const tabId = this.getAttribute('data-tab');

      // Скрыть все контенты табов
      tabContents.forEach(content => {
        content.classList.remove('active');
      });

      // Отобразить только контент выбранного таба
      document.getElementById(tabId).classList.add('active');

      // Убрать класс active со всех табов
      tabs.forEach(tab => {
        tab.classList.remove('active');
      });

      // Добавить класс active только выбранному табу
      this.classList.add('active');
    });
  });
});


