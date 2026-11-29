// Week 3: JavaScript features for Shivam Mishra's portfolio

// ---------- 1. Dark / light mode button ----------
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

// Load the saved theme (if any) when the page opens
let savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

themeToggle.addEventListener("click", function () {
  savedTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(savedTheme);
  localStorage.setItem("theme", savedTheme);
});

// ---------- 2. Contact form email check ----------
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("form-message");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = "form-message " + type;
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const email = emailInput.value.trim();

  if (email === "") {
    showMessage("Please enter your email address.", "error");
    emailInput.classList.add("invalid");
    emailInput.focus();
  } else if (!emailPattern.test(email)) {
    showMessage("Please enter a valid email address (e.g. you@example.com).", "error");
    emailInput.classList.add("invalid");
    emailInput.focus();
  } else {
    showMessage("Thank you! Your message is ready to be sent.", "success");
    emailInput.classList.remove("invalid");
    contactForm.reset();
  }
});

// Remove the red error style as soon as the user starts typing again
emailInput.addEventListener("input", function () {
  emailInput.classList.remove("invalid");
  formMessage.textContent = "";
});

// ---------- 3. Back to top button ----------
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
