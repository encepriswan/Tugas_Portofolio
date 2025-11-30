// Loading Screen
window.onload = () => {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 1000);
};

// Parallax 3D
document.addEventListener("mousemove", (e) => {
  document.querySelectorAll("[data-depth]").forEach(layer => {
    const depth = layer.getAttribute("data-depth");
    const movement = (e.clientX * depth) / 100;
    layer.style.transform = `translateX(${movement}px)`;
  });
});

