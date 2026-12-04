
(() => {
  const searchInput = document.getElementById("faqSearch");
  const clearButton = document.getElementById("clearSearch");
  const items = [...document.querySelectorAll(".faq-item")];
  const topicLinks = [...document.querySelectorAll(".topic-link")];
  const categorySelect = document.getElementById("categorySelect");
  const noResults = document.getElementById("noResults");
  const count = document.getElementById("questionCount");

  let activeTopic = "all";

  function updateFaqs() {
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;

    items.forEach((item) => {
      const matchesTopic =
        activeTopic === "all" ||
        item.dataset.category === activeTopic;

      const matchesText =
        item.textContent.toLowerCase().includes(query);

      const show = matchesTopic && matchesText;

      item.classList.toggle("d-none", !show);

      if (show) visible++;
    });

    count.textContent =
      `${String(visible).padStart(2, "0")} QUESTIONS`;

    noResults.classList.toggle("d-none", visible !== 0);
  }

  function setTopic(topic) {
    activeTopic = topic;

    topicLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.dataset.topic === topic
      );
    });

    if (categorySelect) {
      categorySelect.value = topic;
    }

    updateFaqs();
  }

  searchInput.addEventListener("input", updateFaqs);

  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    setTopic("all");
    searchInput.focus();
  });

  topicLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setTopic(link.dataset.topic);
    });
  });

  categorySelect?.addEventListener("change", (event) => {
    setTopic(event.target.value);
  });
})();