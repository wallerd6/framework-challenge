document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("faqSearch");
  const categoryButtons = document.querySelectorAll(".category-btn");
  const faqItems = document.querySelectorAll(".faq-item");
  const noResults = document.getElementById("noResults");

  let activeCategory = "all";

  function filterFAQs() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    faqItems.forEach(function (item) {
      const category = item.dataset.category;
      const text = item.textContent.toLowerCase();

      const matchesCategory =
        activeCategory === "all" || category === activeCategory;

      const matchesSearch = text.includes(searchTerm);

      if (matchesCategory && matchesSearch) {
        item.classList.remove("d-none");
        visibleCount++;
      } else {
        item.classList.add("d-none");
      }
    });

    noResults.classList.toggle("d-none", visibleCount !== 0);
  }

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      categoryButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });

      button.classList.add("active");
      activeCategory = button.dataset.category;

      filterFAQs();
    });
  });

  searchInput.addEventListener("input", filterFAQs);

  filterFAQs();
});
