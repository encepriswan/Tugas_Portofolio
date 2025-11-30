// simple fade animation
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    ".about-hero, .profile-card, .vm-card, .timeline-item, .skill-box"
  );

  elements.forEach((el, i) => {
    el.style.opacity = 0;
    el.style.transform = "translateY(20px)";
    setTimeout(() => {
      el.style.transition = "0.7s";
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }, i * 120);
  });
});
