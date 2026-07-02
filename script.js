// script.js
// Handles dark mode toggle, mobile menu, and contact form validation

// ---------- DARK MODE ----------
const themeBtn = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "dark") {
  document.body.classList.add("dark-mode");
  if (themeBtn) themeBtn.textContent = "Light mode";
}

if (themeBtn) {
  themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      themeBtn.textContent = "Light mode";
    } else {
      localStorage.setItem("theme", "light");
      themeBtn.textContent = "Dark mode";
    }
  });
}

// ---------- MOBILE MENU ----------
const menuBtn = document.querySelector(".hamburger");
const menu = document.querySelector(".nav-menu");

if (menuBtn && menu) {
  menuBtn.addEventListener("click", function () {
    menu.classList.toggle("active");

    // update aria-expanded so screen readers know if the menu is open
    if (menu.classList.contains("active")) {
      menuBtn.setAttribute("aria-expanded", "true");
    } else {
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  // close the menu after clicking a link, mostly useful on mobile
  const links = document.querySelectorAll(".nav-link");
  for (let i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
      menu.classList.remove("active");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  }
}

// ---------- CONTACT FORM VALIDATION ----------
// this only checks the fields on the front end, there is no server behind this
const form = document.getElementById("contact-form");

if (form) {
  const nameField = document.getElementById("name");
  const emailField = document.getElementById("email");
  const messageField = document.getElementById("message");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    removeOldErrors();
    let formOk = true;

    if (nameField.value.trim().length < 3) {
      showFieldError(nameField, "Please enter your full name (at least 3 characters)");
      formOk = false;
    }

    // basic email pattern, not perfect but good enough for this assignment
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailField.value.trim())) {
      showFieldError(emailField, "Please enter a valid email address");
      formOk = false;
    }

    if (messageField.value.trim().length < 10) {
      showFieldError(messageField, "Message needs to be at least 10 characters");
      formOk = false;
    }

    if (formOk) {
      alert("Thanks! Your message has been submitted (this is a front end only demo, nothing is actually sent).");
      form.reset();
    }
  });
}

function showFieldError(field, msg) {
  const error = document.createElement("small");
  error.className = "field-error";
  error.style.color = "red";
  error.style.display = "block";
  error.style.marginTop = "4px";
  error.textContent = msg;
  field.parentElement.appendChild(error);
  field.style.borderColor = "red";
}

function removeOldErrors() {
  const oldErrors = document.querySelectorAll(".field-error");
  oldErrors.forEach(function (el) {
    el.remove();
  });

  const inputs = document.querySelectorAll("#contact-form input, #contact-form textarea");
  inputs.forEach(function (el) {
    el.style.borderColor = "";
  });
}