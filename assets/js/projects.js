// ===========================
// DATA PROJECT
// ===========================
const projects = [
  {
    id: 1,
    title: "Pendirian PT Baru",
    category: "Legal",
    description: "Layanan pengurusan izin pendirian PT termasuk akta, NIB, dan OSS.",
    image: "assets/img/projects/pt.jpg"
  },
  {
    id: 2,
    title: "Pembuatan KTA Asosiasi",
    category: "Certification",
    description: "Penerbitan kartu tanda anggota resmi untuk organisasi.",
    image: "assets/img/projects/kta.jpg"
  },
  {
    id: 3,
    title: "Pelatihan dan Pengembangan SDM",
    category: "Training",
    description: "Program pelatihan dasar dan Pengembangan SDM.",
    image: "assets/img/projects/training.jpg"
  },
  {
    id: 4,
    title: "Layanan Jasa Tenaga Kerja",
    category: "Workforce",
    description: "Outsourcing profesional siap kerja.",
    image: "assets/img/projects/security-staff.jpg"
  }
];

// ===========================
// RENDER PROJECTS
// ===========================
function renderProjects(filter = "all") {
  const container = document.getElementById("project-list");
  container.innerHTML = "";

  let filtered = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  filtered.forEach((p, index) => {
    const card = `
      <div class="project-card" onclick="openDetail(${p.id})" style="animation-delay:${index * 0.15}s">
        <div class="img-box">
          <img src="${p.image}">
        </div>
        <div class="card-content">
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <span class="tag">${p.category}</span>
        </div>
      </div>
    `;
    container.innerHTML += card;
  });
}

renderProjects();

// FILTER BUTTONS
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");
    renderProjects(category);
  });
});

// GO TO DETAIL
function openDetail(id) {
  localStorage.setItem("selected_project", id);
  window.location.href = "project-detail.html";
}
