import "./style.css";
const faqBtns = document.querySelectorAll(".faq-btn");

faqBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const content = item.querySelector(".faq-content");
    const icon = item.querySelector(".icon");

    document.querySelectorAll(".faq-item").forEach((faq) => {
      if (faq !== item) {
        faq.querySelector(".faq-content").classList.add("hidden");
        faq.querySelector(".icon").textContent = "+";
      }
    });

    if (content.classList.contains("hidden")) {
      content.classList.remove("hidden");
      icon.textContent = "×";
    } else {
      content.classList.add("hidden");
      icon.textContent = "+";
    }
  });
});