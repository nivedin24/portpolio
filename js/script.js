// Nived K K portfolio — plain JavaScript, no libraries.
document.body.classList.add("js-enabled");

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

// Highlight the current section and update reading progress.
const sections = document.querySelectorAll("main section[id]");
const progress = document.getElementById("readingProgress");
function updateNavigation() {
  let current = "home";
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 130) current = section.id;
  });
  navItems.forEach((link) => {
    const active = link.getAttribute("href") === "#" + current;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  const total = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (total > 0 ? Math.min(100, window.scrollY / total * 100) : 0) + "%";
}
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();

// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

// Simple typing animation in the hero.
const typingText = document.getElementById("typingText");
const phrases = ["BCA 1st-Year Student", "Curious Problem Solver", "Future Developer"];
let phraseIndex = 0;
let characterIndex = phrases[0].length;
let deleting = true;

function typeHeroText() {
  const currentPhrase = phrases[phraseIndex];
  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }
  typingText.textContent = currentPhrase.slice(0, characterIndex);

  let delay = deleting ? 45 : 85;
  if (!deleting && characterIndex === currentPhrase.length) {
    deleting = true;
    delay = 1300;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 350;
  }
  window.setTimeout(typeHeroText, delay);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setTimeout(typeHeroText, 1800);
}

// Light / dark theme toggle. The cinematic theme is the default.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
});

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Add/remove skills. Skills are only shown on this page; they are not saved to a server.
const skillsGrid = document.getElementById("skillsGrid");
skillsGrid.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-skill")) {
    event.target.closest(".skill-card").remove();
  }
});

document.getElementById("addSkillBtn").addEventListener("click", () => {
  const skillName = window.prompt("Enter a skill you are genuinely learning:");
  if (!skillName || !skillName.trim()) return;

  const skillLevel = window.prompt("Add a level, for example: Beginner · Learning", "Beginner · Learning");
  const card = document.createElement("article");
  card.className = "skill-card reveal visible";

  const top = document.createElement("div");
  top.className = "skill-card-top";
  const icon = document.createElement("span");
  icon.className = "skill-icon";
  icon.textContent = skillName.trim().slice(0, 4);
  const removeButton = document.createElement("button");
  removeButton.className = "remove-skill";
  removeButton.type = "button";
  removeButton.setAttribute("aria-label", `Remove ${skillName.trim()} skill`);
  removeButton.textContent = "×";
  top.append(icon, removeButton);

  const heading = document.createElement("h3");
  heading.textContent = skillName.trim();
  const description = document.createElement("p");
  description.textContent = "Add a short description in the HTML file";
  const level = document.createElement("span");
  level.className = "level-tag";
  level.textContent = skillLevel && skillLevel.trim() ? skillLevel.trim() : "Learning";

  card.append(top, heading, description, level);
  skillsGrid.appendChild(card);
});

// The same modal displays honest certificate, project and resume placeholders.
const previewDialog = document.getElementById("previewDialog");
const dialogText = document.getElementById("dialogText");
const dialogTitle = document.getElementById("dialogTitle");
const dialogHint = document.getElementById("dialogHint");

function showPreview(title, text, hint) {
  dialogTitle.textContent = title;
  dialogText.textContent = text;
  dialogHint.textContent = hint;
  previewDialog.showModal();
}

document.querySelectorAll(".certificate-view").forEach((button) => {
  button.addEventListener("click", () => {
    showPreview("Certificate preview", button.dataset.certificate,
      "No certificate has been uploaded. Add the genuine file when available.");
  });
});

document.querySelectorAll(".project-details").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    showPreview(card.querySelector("h3").textContent,
      card.querySelector(".project-content p").textContent,
      "This is a sample project idea. A live demo or repository can be added after completion.");
  });
});

document.getElementById("resumeLink").addEventListener("click", () => {
  showPreview("Resume", "A resume has not been uploaded yet.",
    "Add a genuine resume PDF to the assets folder and replace this button with a download link.");
});
document.getElementById("dialogClose").addEventListener("click", () => previewDialog.close());
previewDialog.addEventListener("click", (event) => {
  if (event.target === previewDialog) previewDialog.close();
});

// Contact form validation. This demo intentionally does not send messages anywhere.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const requiredFields = contactForm.querySelectorAll("input[required], textarea[required]");
  let isValid = true;

  requiredFields.forEach((field) => {
    field.classList.remove("invalid");
    if (!field.value.trim()) {
      field.classList.add("invalid");
      isValid = false;
    }
  });

  const emailField = document.getElementById("contactEmail");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
    emailField.classList.add("invalid");
    isValid = false;
  }

  formMessage.className = "form-note";
  if (!isValid) {
    formMessage.textContent = "Please complete every field and enter a valid email address.";
    formMessage.classList.add("error");
    return;
  }

  formMessage.textContent = "Looks good! This form is a demo and your message was not sent. Use the email link to contact Nived directly.";
  formMessage.classList.add("success");
  requiredFields.forEach((field) => field.classList.remove("invalid"));
});

// Update the footer year automatically.
document.getElementById("currentYear").textContent = new Date().getFullYear();

