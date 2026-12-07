document.addEventListener("DOMContentLoaded", () => {
  // 1. Dark / Light Mode Toggle
  const themeToggleBtn = document.getElementById("theme-toggle");
  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeToggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  });

  // 2. Downloadable PDF Resume Button
  const downloadPdfBtn = document.getElementById("download-pdf");
  downloadPdfBtn.addEventListener("click", () => {
    const element = document.getElementById("portfolio-content");
    const options = {
      margin: 0.3,
      filename: "Isabella_Rodriguez_Portfolio.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
    };
    html2pdf().set(options).from(element).save();
  });

  // 3. Interactive Timeline Toast Notification
  const toast = document.getElementById("toast");
  const timelineItems = document.querySelectorAll(".timeline-item");
  let toastTimeout;

  timelineItems.forEach((item) => {
    item.addEventListener("click", () => {
      const title = item.getAttribute("data-title");
      toast.textContent = `Viewing details: ${title}`;
      toast.classList.add("show");
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
      }, 3000);
    });
  });

  // 4. Contact Form Validation
  const contactForm = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      feedback.style.color = "#dc2626";
      feedback.textContent = "Error: Please enter your name.";
      return;
    }
    if (!emailRegex.test(email)) {
      feedback.style.color = "#dc2626";
      feedback.textContent = "Error: Please enter a valid email address.";
      return;
    }
    if (message.length < 10) {
      feedback.style.color = "#dc2626";
      feedback.textContent = "Error: Message must be at least 10 characters long.";
      return;
    }

    feedback.style.color = "#16a34a";
    feedback.textContent = "Message sent successfully!";
    contactForm.reset();
  });
});