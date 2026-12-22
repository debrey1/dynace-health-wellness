let currentLang = "fr";
const toggle = document.getElementById("languageToggle");
toggle.addEventListener("click", () => {
  currentLang = currentLang === "fr" ? "en" : "fr";
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-fr][data-en]").forEach(el => {
    el.textContent = el.dataset[currentLang];
  });
  document.getElementById("email").placeholder = currentLang === "fr" ? "Votre adresse e-mail" : "Your email address";
  toggle.textContent = currentLang === "fr" ? "FR / EN" : "EN / FR";
});
document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("signupForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formMessage").textContent = currentLang === "fr"
    ? "Merci ! Le formulaire est une démonstration et n'enregistre pas encore votre adresse."
    : "Thank you! This demo form does not store your email yet.";
});