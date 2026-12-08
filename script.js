document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector("#main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(expanded));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const filterChips = document.querySelectorAll(".filter-chip");
  const offeringCards = document.querySelectorAll(".offering-card");

  if (filterChips.length > 0 && offeringCards.length > 0) {
    filterChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        const filterValue = chip.dataset.filter;

        filterChips.forEach((btn) => btn.classList.remove("active"));
        chip.classList.add("active");

        offeringCards.forEach((card) => {
          const cardCategory = card.dataset.category;
          const matches = filterValue === "all" || cardCategory === filterValue;
          card.style.display = matches ? "" : "none";
        });
      });
    });
  }

  const inquiryForm = document.querySelector("#inquiry-form");
  const statusBanner = document.querySelector("#inquiry-status");

  if (inquiryForm && statusBanner) {
    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameField = document.querySelector("#player-name");
      const interestField = document.querySelector("#interest-select");
      const detailsField = document.querySelector("#visit-details");

      const visitorName = nameField && nameField.value.trim() ? nameField.value.trim() : "Visitor";
      const interest = interestField ? interestField.value : "Arcade, Pool & Snooker";
      const details = detailsField && detailsField.value.trim() ? ` Details: "${detailsField.value.trim()}".` : "";

      statusBanner.hidden = false;
      statusBanner.innerHTML =
        `<strong>Inquiry noted for ${escapeHtml(visitorName)}!</strong> ` +
        `Selected option: <strong>${escapeHtml(interest)}</strong>.${escapeHtml(details)} ` +
        `We are at 2nd Floor, SI - 8A, Block I, Shastri Nagar, Ghaziabad, UP 201002 ` +
        `(Open 11:00 AM &ndash; 11:00 PM daily; Happy Hours 2:00 PM &ndash; 5:00 PM).`;
    });
  }

  function escapeHtml(value) {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }
});
