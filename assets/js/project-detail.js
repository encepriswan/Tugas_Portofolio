const projects = JSON.parse(localStorage.getItem("projectsData")) || [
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
    description: "Penerbitan kartu tanda anggota resmi.",
    image: "assets/img/projects/kta.jpg"
  },
  {
    id: 3,
    title: "Pelatihan dan Pengembangan SDM",
    category: "Training",
    description: "Program pelatihan untuk SDM.",
    image: "assets/img/projects/training.jpg"
  },
  {
    id: 4,
    title: "Layanan Jasa Tenaga Kerja",
    category: "Workforce",
    description: "Pengadaan tenaga kerja profesional.",
    image: "assets/img/projects/security-staff.jpg"
  }
];

const id = localStorage.getItem("selected_project");
const project = projects.find(p => p.id == id);

document.getElementById("detail-img").src = project.image;
document.getElementById("detail-title").textContent = project.title;
document.getElementById("detail-category").textContent = project.category;
document.getElementById("detail-desc").textContent = project.description;
