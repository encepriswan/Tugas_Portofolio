// ============= PARALLAX BACKGROUND =============
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth) * 20;
  const y = (e.clientY / window.innerHeight) * 20;
  document.getElementById("particle-bg").style.transform = `translate(${x}px, ${y}px)`;
});

// ============= FORM MESSAGE =============
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Pesan berhasil dikirim!");
});
