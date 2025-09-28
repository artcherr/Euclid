document.addEventListener('DOMContentLoaded', function () {
  const searchIcon = document.querySelector('.search');
  const searchForm = document.querySelector('.search-form-container');
  const searchInput = document.getElementById('searchInput');
  const closeBtn = document.querySelector('.close');
  const submitBtn = document.querySelector('.submit-btn');

  searchIcon.addEventListener('click', function (event) {
    event.preventDefault();
    searchForm.classList.toggle('hidden');
    searchInput.focus();
  });

  closeBtn.addEventListener('click', function (event) {
    event.preventDefault();
    searchForm.classList.add('hidden');
  });

  document.getElementById('searchForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const searchQuery = searchInput.value;
    console.log('Вы искали:', searchQuery);
    searchInput.value = '';
    searchForm.classList.add('hidden');
  });

  submitBtn.addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById('searchForm').submit();
  });
});
